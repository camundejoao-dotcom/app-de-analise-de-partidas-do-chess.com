// Gera as partidas de exemplo (motor jogando fraco) já analisadas.
const N=process.argv[2]; const {Chess}=require(N+'/node_modules/chess.js'); global.Chess=Chess;
const C=require('./src/core.js'), fs=require('fs');
let seed=7; const R=()=>(seed=(seed*16807)%2147483647)/2147483647, pick=a=>a[Math.floor(R()*a.length)];
const BOOK={w:[['e4 e5 Nf3 Nc6 Bc4 Bc5','Italian-Game-Giuoco-Piano'],['e4 e5 Nf3 Nc6 Bc4 Nf6','Italian-Game-Two-Knights-Defense'],['e4 e5 Nf3 d6','Philidor-Defense'],['e4 c5 Nf3 d6','Sicilian-Defense'],['e4 d5 exd5 Qxd5','Scandinavian-Defense'],['e4 e6 d4 d5','French-Defense']],
 b:[['e4 e5 Nf3 Nc6 Bc4 Bc5','Italian-Game'],['e4 e5 Nf3 Nc6 Bb5','Ruy-Lopez-Opening'],['e4 e5 Qh5 Nc6','Kings-Pawn-Opening-Wayward-Queen-Attack'],['d4 d5 c4 e6','Queens-Gambit-Declined'],['d4 d5 Bf4 Nf6','London-System']]};
(async()=>{
 const eng=await require(N+'/node_modules/stockfish/bin/stockfish-19-lite-single.js')();
 const E=C.uciEngine(s=>eng.processCommand?eng.processCommand(s):eng.ccall('command',null,['string'],[s],{async:/^go/.test(s)}));
 eng.listener=s=>E.line(s);
 const out=[],an={}; let my=842, t=Date.UTC(2026,9,2,22)/1000; const NG=+process.argv[3]||36;
 for(let i=0;i<NG;i++){
  const me=i%2?'b':'w',[line,eco]=pick(BOOK[me]),ch=new Chess(); line.split(' ').forEach(m=>ch.move(m));
  const op=Math.round(my-60+R()*120); let clk=[600,600]; const cl=[]; const push=()=>{const k=(cl.length)%2;const sp=cl.length<8?1+R()*4:R()<.35?1+R()*3:4+R()*22;clk[k]=Math.max(3,clk[k]-sp);cl.push(clk[k]);};
  ch.history().forEach(push); let end='',win=null;
  while(!end){
   if(ch.isCheckmate()){end='checkmated';win=ch.turn()==='w'?'b':'w';break} if(ch.isGameOver()||ch.history().length>150){end='agreed';break}
   if(clk[0]<=3||clk[1]<=3){end='timeout';win=clk[0]<=3?'b':'w';break}
   const f=ch.fen(),e=await E.go(f,'nodes 6000'),mine=ch.turn()===me;
   if(ch.history().length>30&&e.cp<-900&&R()<.12){end='resigned';win=ch.turn()==='w'?'b':'w';break}
   const mv=ch.moves(); let m; const x=R();
   if(x<(mine?.09:.10)){ // descuido plausível: lance de peça ao acaso
     const c=ch.moves({verbose:true}).filter(m=>m.piece!=='k'); m=c.length?pick(c).san:pick(mv);
   } else if(x<.5){ const w=await E.go(f,'depth 1',['Skill Level value 2']); await E.go(f,'depth 1',['Skill Level value 20']); m=w.best } else m=e.best;
   ch.move(typeof m==='string'&&/^[a-h][1-8][a-h][1-8]/.test(m)?{from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]}:m); push();
  }
  const fmt=s=>`${Math.floor(s/3600)}:${String(Math.floor(s%3600/60)).padStart(2,'0')}:${(s%60).toFixed(1).padStart(4,'0')}`;
  const H=ch.history(),mv=H.map((s,k)=>`${k%2?'':(k/2+1)+'. '}${s} {[%clk ${fmt(cl[k])}]}`).join(' ');
  const res=win===null?'1/2-1/2':win==='w'?'1-0':'0-1'; t+=R()<.55?1500:86400+Math.round(R()*30000);
  if(win) my+=win===me?8:-8; const A={username:'exemplo',rating:my},B={username:'adversario'+(i+1),rating:op};
  A.result=win===me?'win':win?end:'agreed'; B.result=win===null?'agreed':win===me?end:'win';
  const g={url:'demo-'+i,rules:'chess',time_class:'rapid',end_time:t,eco:'https://www.chess.com/openings/'+eco,white:me==='w'?A:B,black:me==='w'?B:A,pgn:`[TimeControl "600"]\n[Result "${res}"]\n\n${mv} ${res}`};
  out.push(g); const rg=C.readGame(g,'exemplo'); an[rg.id]=await C.analyseGame(rg,f=>E.go(f,'nodes 60000')); process.stderr.write(`${i} ${rg.res} ${H.length} acc ${an[rg.id].acc.toFixed(0)} mist ${an[rg.id].mist.length}\n`);
 }
 fs.writeFileSync('src/demo.json',JSON.stringify({games:out,an})); const G=out.map(g=>C.readGame(g,'exemplo')),S=C.stats(G),Z=C.summary(Object.values(an),new Map(G.map(g=>[g.id,g])));
 console.log(Z.ph,Z.themes,C.diagnose(S,Z).map(x=>(x.good?'+ ':'- ')+x.t+' | '+x.d).join('\n')); console.log(Z.bad.slice(0,6).map(C.explain));
 for(const l of C.LINES){const c=new Chess();for(const m of l.m.split(' '))c.move(m);const my=l.m.split(' ').filter((_,i)=>(i%2===0)===(l.s==='w')).length;if(my!==l.why.length)console.log('LINHA',l.id,my,l.why.length)}
 process.exit();
})();
