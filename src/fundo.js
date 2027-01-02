// ---------- aprofundamento das aulas ----------
// Telas e exercícios extras de cada etapa. "#nível.etapa" abre a etapa ("<": antes da última página; "<<": no começo).
// Linha solta = leitura; "> posição|casas e setas|texto" = leitura com tabuleiro; "?" pergunta; "!" lance; "=" continua a posição anterior; "," separa lances aceitos; ";" traz a resposta.
const FUNDO = String.raw`#1.13
{valores}Um quadro para guardar. Ao lado de cada peça está a quantidade de peões que ela vale. A torre vale cinco. A dama vale nove, quase duas torres. O rei não tem preço: quem perde o rei perde a partida.
Use o quadro para pensar em trocas. Trocar cavalo por bispo é igual: 3 por 3. Trocar torre por cavalo é ruim para quem dá a torre: perde 5 e recebe 3. Trocar a dama por duas torres costuma ser bom para quem recebe as torres: 9 por 10.
? Você pode dar um bispo e receber três peões do adversário. Pela tabela, essa troca é... | Igual: 3 por 3 / Ótima para mim / Péssima para mim | Três peões valem o mesmo que um bispo. Quando a conta empata, decida pela posição: fique com o que vai ajudar mais na partida.
#2.1
> 4k3/8/2n5/4p3/8/5N2/8/4K3|f3e5 c6e5|Toda peça que se move faz três mudanças. Passa a atacar casas novas. Deixa de atacar casas antigas. E abre ou fecha linhas para as outras. Aqui o seu cavalo ataca o peão de e5, e o cavalo preto de c6 o defende.
> 4k3/8/8/4p3/1n6/5N2/8/4K3|f3e5|Agora imagine que o cavalo preto foi de c6 para b4, talvez atrás de um peão. Ninguém tocou no peão de e5, mas ele ficou sozinho. Quem olha só para b4 não percebe.
! = | f3e5 | Aproveite: capture o peão que ficou sem defesa. | O lance do adversário dava um presente, e você só viu porque olhou a casa de onde o cavalo saiu.
O mesmo vale para você. Antes de mexer uma peça, pergunte o que ela está segurando. Se ela protege alguma coisa, resolva isso primeiro ou escolha outra peça para mover. A maioria das peças perdidas por quem está começando se perde assim, e não por um golpe brilhante do adversário.
#2.2
> 6k1/6Q1/6K1/8/8/8/8/8 b|g7g8 g6g7|O mate mais comum de todos usa a dama encostada no rei, com outra peça protegendo. Aqui a dama está em g7, e o seu rei a protege. O rei preto não pode capturá-la, porque entraria em uma casa atacada. Também não pode fugir: a dama ataca f8, h8, f7 e h7.
> 6k1/5Q2/6K1/8/8/8/8/8 b|g8h8|Uma casa muda tudo. Com a dama em f7, ela ainda está protegida e dá xeque, mas não ataca h8. O rei preto foge para lá, e não é mate. Antes de comemorar, confira cada casa em volta do rei.
> 7k/8/5K2/8/8/8/8/6Q1|g1g7 f6g7|Treine o mesmo desenho. O rei preto está no canto, e o seu rei vigia g7. Falta a dama encostar.
! = | g1g7 | Dê o mate com a dama encostada no rei preto. | O seu rei protege a dama, e a dama ataca g8 e h7. As três casas do canto estão fechadas.
Para conferir se é mate, faça sempre três perguntas. O rei pode fugir? Alguém pode capturar a peça que dá o xeque? Alguém pode entrar no meio? Se as três respostas forem “não”, é mate. Se uma for “sim”, é só um xeque.
#2.4
> rnbqkb1r/pppp1ppp/5n2/4N3/4P3/8/PPPP1PPP/RNBQKB1R|e5|Nem todo peão do centro é de graça. Nesta posição, chamada Defesa Russa, as pretas não defenderam e5. Elas atacaram o seu peão de e4 com o cavalo. Você capturou um peão, e elas querem capturar outro.
Antes de aceitar um presente, pare e faça a conta completa. O que eu ganho agora? O que o adversário captura em seguida? Minha peça consegue voltar? Se, no fim da conta, você ficou igual ou melhor, pode capturar sem medo.
? O adversário deixou um peão sem defesa. Se você o capturar, a sua dama fica longe e sem caminho de volta. O que fazer? | Não capturar, porque a dama vale muito mais / Capturar, porque é de graça / Capturar e torcer | Um peão vale 1, e a dama vale 9. Só arrisque a dama quando tiver certeza de que ela volta.
#2.6
> 6k1/5pp1/7p/8/8/8/5PPP/3R2K1|d1d8 h7|Compare com o exemplo anterior. Agora as pretas já avançaram o peão para h6. A torre ainda pode dar xeque em d8, mas o rei foge por h7. A mesma ideia deixou de ser mate por causa de um único peão.
! r5k1/5ppp/8/8/8/4R3/4RPPP/6K1 | e3e8;a8e8 | Aqui a última fileira tem um defensor, a torre de a8. Mas você tem duas torres na mesma coluna. Comece com a da frente. | A torre preta capturou. Era a única defesa dela, e acabou.
! = | e2e8 | Agora a outra torre termina. | Dois atacantes contra um defensor. Sempre que o rei estiver preso atrás dos peões, conte quantas peças vigiam a última fileira e quantas suas chegam lá.
#2.8
> 7k/5Q1p/8/8/8/8/6PP/5RK1|f7f8|Por que a dama precisa de ajuda? Porque o rei também captura. Uma dama encostada no rei, sem ninguém para protegê-la, é só um presente de 9 pontos.
Antes de entrar com a dama, aponte com o dedo a peça que a protege na casa de chegada. Se você não achar nenhuma, procure outro lance. Torre atrás na mesma coluna, bispo atrás na mesma diagonal, cavalo que alcança a casa, peão na diagonal: qualquer uma serve.
! 6k1/5ppp/8/8/8/3B4/2Q3PP/6K1 | c2c8 | Nesta posição, a dama e o bispo apontam para h7, mas existe algo mais simples. Olhe a última fileira e dê o mate. | O rei está preso atrás dos peões, e as pretas não têm nenhuma peça para entrar no meio. A bateria em h7 só daria um xeque.
#2.12
> 3r2k1/5ppp/8/8/8/7P/5PP1/R5K1|h2 d8d1|Depois de h3, a torre preta ainda pode dar xeque em d1, se a sua sair de a1. Mas o seu rei vai para h2 e está salvo. O xeque virou um lance sem perigo.
Qual peão avançar? O da coluna “h” costuma ser o mais seguro, porque abre a saída e quase não enfraquece o resto. O da coluna “g” também abre uma casa, mas deixa buracos em f3 e h3, perto do seu rei. Evite mexer no da coluna “f”, que protege o centro do abrigo.
! 3rr1k1/5ppp/8/8/8/8/3R1PPP/3R2K1 | d2d8;e8d8 | Agora ataque. As pretas têm duas torres na última fileira, e você tem duas na coluna “d”. Conte e comece a captura. | Você capturou uma torre, e a outra capturou de volta. Falta a sua segunda torre.
! = | d1d8 | Capture de novo. | É mate do corredor. As pretas não abriram uma saída a tempo e pagaram com a partida.
#2.7
> 8/8/8/1k6/R7/7R/8/6K1|b5 a4|O rei preto pode atrapalhar: ele anda até uma torre para capturá-la. Aqui ele encostou na torre de a4. Não perca a calma nem a torre.
! = | a4e4,a4f4,a4g4,a4h4 | Leve a torre atacada para o outro lado, na mesma fileira. Ela continua fechando a linha, e o rei fica longe. | A parede da fileira 4 continua de pé. O rei gastou um lance para nada, e você volta a empurrá-lo.
Cuidado também com o afogamento. Com duas torres, é fácil deixar o rei preto sem nenhum lance e sem xeque. Antes de um lance calmo, veja se ele ainda pode andar. Se não puder, o lance tem de ser xeque.
#2.9
> 8/8/8/8/8/8/8/5B2|f1a6 f1h3|Para que serve saber a cor das casas? Este bispo está em f1. Pela conta, 6 + 1 = 7, ímpar: casa clara. Ele vai passar a partida inteira nas casas claras.
? 8/8/8/8/8/8/8/5B2 | Com este bispo em casa clara, você consegue atacar um peão preto parado em d6? Faça a conta: d = 4. | Não: 4 + 6 = 10, casa escura / Sim: 4 + 6 = 10, casa clara / Só depois do roque | O peão está em casa escura, e o bispo nunca chega lá. Você precisa de outra peça, e soube disso sem mover nada.
Os jogadores usam isso o tempo todo. Se o adversário só tem o bispo das casas claras, ponha os seus peões e o seu rei em casas escuras: ele não os alcança. É uma vantagem pequena, que dura a partida inteira.
#2.13
> 4k3/8/8/b7/8/8/8/R3K3|a1a5 a5e1|O exemplo agora é ao contrário. O seu rei está em xeque do bispo de a5, e a sua torre de a1 vê esse bispo pela coluna “a”. Quem olha só perto do rei procura uma fuga. Quem olha o tabuleiro inteiro vê a captura.
! = | a1a5 | Resolva o xeque do melhor jeito. | Você saiu do xeque e ganhou um bispo. Diante de um xeque, olhe primeiro se dá para capturar quem ataca.
Para não deixar escapar essas linhas longas, percorra o tabuleiro com um método. Pegue uma peça de cada vez e siga cada caminho dela até bater em alguma coisa. Faça primeiro com as do adversário, depois com as suas. No começo leva meio minuto. Em poucas semanas, leva segundos.
#2.14
Veja como o conselho funciona na prática. Você achou uma captura que ganha um cavalo. Ótimo: guarde essa ideia. Agora gaste mais alguns segundos procurando um mate, a captura de uma dama ou de uma torre. Se não aparecer nada, jogue a captura do cavalo.
! 3r2k1/5ppp/8/8/8/2n5/2Q2PPP/3R2K1 | d1d8 | Experimente. Você pode capturar o cavalo de c3 com a dama, e seria um bom lance. Existe um melhor? | Mate. Quem capturasse o cavalo também ficaria ganhando, mas a partida continuaria.
Neste nível você aprendeu a achar peças soltas, a contar atacantes e defensores, a dar o mate do corredor e a abrir uma saída para o seu rei. Essas quatro coisas decidem a maior parte das partidas de quem está começando. Se alguma ainda parece difícil, volte à etapa dela antes do chefe.
#2.11 <
Combine as ideias deste nível enquanto joga. Nos primeiros lances, siga a Italiana. Depois, a cada lance do adversário, olhe o que ele atacou e o que deixou solto. Antes de cada lance seu, confira se a peça vai parar em um lugar seguro. Não precisa ser rápido: contra o computador não há relógio.
#2.15 <
Um plano para este chefe: abra com peões no centro, tire cavalos e bispos e proteja o rei. Depois espere. Ele deixa peças sem defesa com frequência, e cada uma vale a sua atenção. Quando tiver vantagem, troque peças iguais. Com o tabuleiro mais vazio, fica mais fácil dar o mate com duas torres ou o do corredor.
#3.1
> 4k3/8/3p4/8/1b3n2/8/8/3Q2K1|b4 f4|Os golpes duplos aparecem em todas as peças. Uma torre ataca duas peças na mesma fileira. Um bispo ataca em duas diagonais. A dama ataca em oito direções. O rei, no final, também faz garfo em duas peças pequenas.
! 4k3/8/8/8/n4b2/8/8/3RK3 | d1d4 | Dê um garfo com a torre: ache a casa de onde ela ataca o cavalo de a4 e o bispo de f4. | Na fileira 4, a torre ataca para os dois lados. O bispo e o cavalo estão soltos, e as pretas só salvam um.
Para um garfo dar lucro, três coisas precisam acontecer. Os alvos têm de valer mais do que a sua peça ou estar sem defesa. A sua peça não pode ser capturada na casa onde parou. E o adversário não pode ter uma resposta que salve os dois, como fugir de um deles dando xeque.
#3.2
> 8/8/3N4/8/8/8/8/8|b5 b7 c4 c8 e4 e8 f5 f7|Repare em um detalhe que ajuda a achar garfos: o cavalo sempre ataca casas da cor <b>oposta</b> à casa em que ele está. Este está em casa escura, e as oito casas atacadas são claras.
Então, para o garfo de cavalo ser possível, os dois alvos precisam estar em casas da <b>mesma cor</b>. Se o rei do adversário está em casa clara e a torre em casa escura, nenhum pulo ataca os dois. Isso poupa muito tempo de procura.
! 2r1k3/8/8/1N6/8/8/8/4K3 | b5d6 | O rei em e8 e a torre em c8 estão em casas claras. Ache o pulo que ataca os dois. | De d6, o cavalo alcança c8 e e8. O rei sai, e você captura a torre.
#3.3
Nem toda ameaça é igual. A mais forte é o xeque, porque não pode ser ignorado. Depois vem a ameaça de mate. Depois, atacar a dama, e então as outras peças. Quando os dois lados se ameaçam, quem tem a ameaça maior joga primeiro na prática.
? O adversário atacou a sua torre com um bispo. Você pode dar um xeque que não muda nada e, no lance seguinte, a torre continuará atacada. O xeque ajudou? | Não, só adiou o problema / Sim, todo xeque ajuda / Sim, porque cansa o adversário | Um xeque vale quando muda alguma coisa a seu favor: tira o rei do lugar, ganha uma peça ou abre um caminho. Se não muda nada, resolva o problema de verdade.
> r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R|f3e5|A iniciativa nasce cedo. Aqui as brancas jogaram o cavalo para f3, e ele atacou o peão de e5. As pretas tiveram de defender. Com um lance útil, as brancas decidiram o que as pretas fariam.
#3.4
> 6k1/8/6K1/8/8/8/8/R7|f7 g7 h7|Outro desenho para guardar. O seu rei está de frente para o rei preto e fecha as três casas da frente dele. Faltam f8 e h8, que ficam na mesma fileira do rei. Uma torre fecha as duas de uma vez.
! = | a1a8 | Dê o mate. | A torre ataca a fileira 8 inteira, e o seu rei fecha a fileira 7. É a mesma conta: cada casa em volta do rei precisa estar fechada por alguém.
Se o seu xeque deixa uma casa livre, não desista da ideia. Veja se outra peça sua pode dar o xeque, ou se dá para fechar essa casa primeiro. Muitos mates em dois são isto: no primeiro lance você fecha a casa, e no segundo dá o xeque.
#3.5
> 7k/8/6Q1/8/8/8/8/K7 b|g7 g8 h7|Este é o erro que mais custa vitórias com a dama. O rei preto está no canto, não está em xeque e não tem nenhuma casa para ir. É a vez dele, e não há lance possível. A partida empatou por <b>afogamento</b>.
? 7k/8/6Q1/8/8/8/8/K7 b | Como evitar esse acidente? | Conferir se o rei ainda tem um lance antes do meu / Dar xeque em todos os lances / Jogar mais depressa | Quando o rei adversário chega à borda, cada lance seu que não for xeque precisa deixar pelo menos uma casa para ele.
! 4k3/8/4K3/8/8/8/1Q6/8 | b2b8,b2h8 | O rei preto está na borda, e o seu rei chegou perto. Dê o mate. | O seu rei fecha a fileira 7, e a dama ataca a fileira 8 inteira. Também seria mate com a dama encostada em e7.
#3.6
O garfo mais forte é o que dá xeque ao mesmo tempo. O rei tem de ser atendido na hora, e o outro alvo fica sem ajuda. Por isso, comece a procura pelos xeques que você tem.
! 6k1/5p1p/8/8/1b6/8/5PPP/3Q2K1 | d1g4 | O bispo preto de b4 está solto, e o rei preto perdeu o peão que o protegia em g7. A dama não captura o bispo agora. Ache a casa de onde ela dá xeque e também o ataca. | De g4, a dama ataca o rei pela coluna e o bispo pela fileira. O rei sai do xeque, e o bispo é seu.
Um aviso sobre a dama: depois de capturar o segundo alvo, ela precisa conseguir voltar. Antes de começar o golpe, imagine onde ela vai estar no fim e veja se alguma peça do adversário pode prendê-la ali.
#3.8
Os descuidos costumam vir em momentos parecidos. Logo depois de uma troca, porque um defensor sumiu do tabuleiro. Quando o adversário ataca alguma coisa sua e só pensa nisso. E quando ele avança um peão que protegia uma peça. Nessas três horas, olhe com atenção dobrada.
! r2q1rk1/ppp2ppp/2n5/3bp3/8/2NB4/PPP2PPP/R2Q1RK1 | c3d5;d8d5 | As pretas deixaram o bispo em d5, defendido só pela dama. Capture com o cavalo. | A dama preta capturou de volta. Parece uma troca igual, mas veja onde ela parou.
! = | d3h7;g8h7 | O seu bispo está na frente da sua dama, na coluna “d”. Saia com um xeque e descubra o ataque à dama preta. | O rei capturou o bispo, e a dama preta de d5 está sozinha na coluna.
! = | d1d5 | Capture a dama. | Uma peça mal defendida puxou a dama preta para a frente da sua. Você já viu uma amostra do ataque descoberto, que volta no nível 5.
#3.11
Quando quiser um garfo, comece pelo fim. Imagine o cavalo já na casa do garfo e veja quem ele atacaria. Falta o rei? Procure um sacrifício, isto é, uma peça que você entrega de propósito, para puxá-lo até lá. Falta a dama? Procure uma oferta que ela seja obrigada a capturar. Está tudo no lugar, mas uma peça protege a casa do garfo? Troque essa peça primeiro.
? O garfo ficaria perfeito, mas um peão preto protege a casa onde o seu cavalo cairia. Qual é a melhor ideia? | Procurar um jeito de tirar ou desviar esse peão / Pular assim mesmo / Esquecer os garfos | Um golpe quase pronto é um bom plano. Muitas partidas se ganham arrumando o detalhe que falta.
#3.12
> 6k1/5ppp/8/8/8/8/1Q3PPP/6K1|b2b8|Calcule este sozinho antes de ler. A dama dá xeque em b8. As pretas têm alguma peça para bloquear? O rei tem casa? Nenhuma das duas coisas. Então é mate em um, e não é preciso procurar mais nada.
! 2r3k1/5ppp/8/8/8/1Q6/5PPP/1R4K1 | b3b8;c8b8 | Agora a última fileira tem um defensor, a torre de c8. Use a dama e a torre, como no exemplo anterior. | A torre preta capturou. Era isso ou levar mate de outro jeito.
! = | b1b8 | Termine. | O desenho se repete: dama na frente, torre atrás, um defensor só. Da próxima vez, você vai reconhecê-lo de longe.
Anote os passos do cálculo: escolho um xeque, vejo todas as respostas, procuro o mate depois de cada uma. Se em alguma resposta eu não achar o mate, volto e escolho outro xeque. É melhor calcular três lances com certeza do que dez com dúvida.
#3.9
? O seu bispo está solto em g5, e o seu cavalo está solto em c3. O que deve preocupar você? | Um lance que ataque os dois ao mesmo tempo / Nada, porque ninguém os ataca agora / Só o bispo | Duas peças soltas são o convite para um garfo de dama. Proteja uma delas, e o golpe perde a força.
O jeito mais simples de não deixar peças soltas é fazer umas protegerem as outras. Cavalos que se defendem, um bispo apoiado por um peão, torres na mesma fileira. Você não precisa pensar nisso o tempo todo: basta conferir depois de cada troca e antes de cada ataque.
#3.13
> r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R|c4f7 f3e5 f3g5|Faça a busca nesta posição comum. Xeques: o bispo captura em f7. Capturas: o bispo em f7 e o cavalo em e5. Ameaças: o cavalo vai a g5 e ataca f7. São três ideias em poucos segundos.
Achar a ideia não é o mesmo que jogá-la. Aqui o xeque em f7 entrega um bispo por um peão e não ganha nada de volta. A lista serve para você não deixar passar nada. Depois dela vem o cálculo, e só então o lance.
#3.14
! 8/6k1/8/2q5/5N2/8/7P/7K | f4e6 | Uma revisão dos garfos. Compare primeiro a cor das casas: o rei está em g7 e a dama em c5, as duas escuras. Então o garfo é possível. Ache o pulo. | De e6, o cavalo ataca g7 e c5. O rei sai do xeque, e você captura a dama.
Neste nível você aprendeu a atacar duas coisas de uma vez, a prever o garfo do adversário e a calcular dois lances. Errar na revisão não é problema: o problema que você erra volta mais tarde, e é nele que você mais aprende.
#3.10 <
Depois da abertura, muita gente joga sem rumo. Experimente esta lista curta. Primeiro, resolvo o que está atacado. Segundo, procuro um golpe. Terceiro, se não há nada, melhoro a minha pior peça. Só com isso, todos os seus lances passam a ter um motivo.
#3.15 <
Como enfrentar o Tico? Mantenha as peças protegidas umas pelas outras e vigie os cavalos dele. Quando ele fizer uma ameaça, não responda no susto: veja se dá para defender e, ao mesmo tempo, atacar alguma coisa. E use a cor das casas: se o seu rei e a sua dama estão em cores diferentes, nenhum cavalo ataca os dois juntos.
#4.1
> rnbqk2r/ppp2ppp/4pn2/3p4/1b1P4/2N1P3/PPP2PPP/R1BQKBNR|b4e1 c3|As cravadas aparecem já na abertura. Aqui o bispo preto de b4 prende o seu cavalo de c3, porque atrás dele está o seu rei. Enquanto isso durar, o cavalo não vigia d5 nem e4.
Há três jeitos de sair de uma cravada. <b>Pôr uma peça no meio</b>, entre a peça presa e a de trás. <b>Tirar a peça de trás</b> da linha, por exemplo com o roque. Ou <b>expulsar quem crava</b>, atacando-o com um peão. Escolha o jeito que também tira uma peça sua de casa.
! = | c1d2,a2a3,g1e2 | Resolva esta cravada com um bom lance. | Com uma peça em d2, o cavalo fica livre. Com o peão em a3, o bispo preto precisa decidir se troca ou recua. Os dois caminhos servem.
#4.2
> 4k3/8/8/8/8/8/8/r3K2R|a1h1 e1|O espeto também acontece com você. A torre preta deu xeque pela primeira fileira, e atrás do seu rei está a sua torre de h1. O rei vai sair, e a torre fica para trás.
Como evitar? Olhe as linhas do seu rei. Se há uma peça sua sem defesa atrás dele, na mesma fileira, coluna ou diagonal, o perigo existe. Basta que as suas torres se protejam, ou que o rei saia da linha antes do xeque.
! 4q3/8/8/4k3/8/8/8/R5K1 | a1e1 | Agora é a sua vez de dar o golpe. Ache a linha em que o rei preto está na frente da dama. | O rei sai da coluna “e”, e a torre captura a dama em e8.
#4.3
> 4k3/4r3/8/4N3/8/8/8/4K3|e7e5|Uma terceira situação confunde muita gente. O cavalo branco está na coluna “e”, entre a torre preta e o seu rei. Ele está cravado? Sim: se sair, a torre dá xeque ao rei. É a cravada que proíbe.
? 4k3/4r3/8/4N3/8/8/8/4K3 | Esse cavalo cravado ainda protege as casas que ele ataca, como d7? O rei preto poderia ir para d7? | Não: o rei não pode entrar em casa atacada, nem por peça cravada / Sim, peça cravada não conta / Só se for xeque | A peça cravada não pode capturar outras peças, mas continua proibindo o rei adversário de entrar nas casas dela. É uma regra que derruba até jogador experiente.
Resumindo: a peça cravada no rei não captura e não defende de verdade as outras peças. Mas ainda fecha casas para o rei do adversário. Por isso ela pode participar de um mate mesmo sem poder sair do lugar.
#4.4
> 4k3/pp3ppp/2n1b3/1B6/3P4/2N5/PP3PPP/4K3|d4d5 c3d5 e6d5|Nem sempre o primeiro ataque basta. Aqui as pretas vigiam d5 com o bispo de e6. Se o peão avançar, será capturado. Então prepare: conte d5 como contaria qualquer casa.
No peão de d5 apontam o bispo preto e, do seu lado, o cavalo de c3. O avanço daria uma troca de peão por bispo, porque o seu cavalo captura de volta. Um peão por um bispo é ótimo para você. A cravada tirou do cavalo de c6 a chance de ajudar.
! = | d4d5;e6d5 | Jogue o avanço. | As pretas preferiram dar o bispo pelo peão.
! = | c3d5 | Capture de volta. | Você ganhou uma peça por um peão. A pressão sobre a peça cravada obrigou as pretas a escolher entre duas perdas.
#4.5
> LOND|d6f4 f4d6|As pretas ofereceram a troca dos bispos em d6. O que fazer? Você pode capturar, recuar para g3 ou deixar o bispo onde está. Se elas capturarem em f4, o peão de e3 captura de volta, e a coluna “e” abre para a sua torre.
! = | f4d6,f4g3,f4e5,b1d2,f1d3,c2c4,c2c3,b1c3 | Escolha uma resposta que não perca nada. | Nesta posição há vários lances bons. O importante é saber o que muda em cada um: trocar simplifica, recuar mantém as peças, deixar convida as pretas a abrir a coluna para você.
O Londres tem um ponto de atenção: o peão de b2. Quando o bispo sai de c1, ninguém cuida desse peão, e a dama preta pode atacá-lo em b6. Respostas simples são levar a dama para b3 ou c1, ou avançar o peão para b3.
#4.6
> 8/8/2k5/8/4q3/8/8/5BK1|f1g2 c6 e4|Confira a linha antes de comemorar. Rei em c6 e dama em e4 estão na mesma diagonal. O bispo em g2 atacaria a dama primeiro, com o rei atrás. Isso não é espeto, é cravada: a dama não pode sair da diagonal.
! = | f1g2;e4g2 | Crave a dama. | A dama preta só podia andar na própria diagonal, então capturou o bispo.
! = | g1g2 | Capture a dama com o rei. | Você trocou um bispo pela dama. Cravada e espeto dão o mesmo prêmio. O que muda é qual das duas peças está na frente.
#4.7
> 2r3k1/5ppp/8/8/8/8/4RPPP/4R1K1|e2e8 c8e8 e1e8|Treine os três passos. Xeque: a torre entra em e8. Respostas: a torre preta captura, e não há outra, porque o rei não tem casa. Mate: a segunda torre captura em e8. Calculado do começo ao fim.
! = | e2e8;c8e8 | Agora jogue o que você calculou. | Exatamente a resposta prevista.
! = | e1e8 | Complete. | Você viu o fim antes do primeiro lance. É isso que os problemas de mate em dois treinam.
E quando há duas respostas possíveis? Faça uma lista curta na cabeça: “se fugir, faço isto; se capturar, faço aquilo”. O xeque só serve quando as duas têm solução. Um mate que funciona contra uma resposta e falha na outra ainda não é mate.
#4.9
> r1bqk2r/ppp2ppp/2np1n2/2b1p1B1/2B1P3/3P1N2/PPP2PPP/RN1QK2R|g5f6 g5d8|Use a ideia também contra a dama. O cavalo de f6 está cravado na frente da dama preta. Ele ainda pode sair, porque atrás não está o rei. Mas enquanto fica, defende mal d5 e e4, e as pretas precisam cuidar dele.
Quando contar defensores, separe em dois grupos. Os que podem capturar sem prejuízo contam inteiro. Os cravados no rei não contam. Os cravados na dama contam pela metade: eles podem sair, mas a um preço alto. Um ataque que parecia fraco às vezes se revela forte depois dessa conta.
#4.11
> 2r3k1/5ppp/8/8/8/8/2R2PPP/2R3K1|c2c8|Duas torres na mesma coluna são mais do que o dobro de uma. A da frente entra, e a de trás protege. Aqui a torre preta está sozinha contra duas.
! = | c2c8 | Aproveite a coluna aberta. | Mate do corredor: a torre de trás protege a da frente, e o rei não tem saída.
Como conseguir uma coluna aberta? Trocando peões. Quando um peão seu captura para o lado, ele abre a coluna de onde saiu. Antes de trocar, veja que coluna vai abrir e qual das suas torres chega primeiro a ela.
#4.12
> r3k3/8/8/8/8/8/6B1/4K3|g2a8|Três perguntas para separar os golpes. As peças estão em linha reta ou diagonal, com a menos valiosa na frente? Cravada. Com a mais valiosa na frente? Espeto. Estão espalhadas? Garfo. Aqui há só um alvo na diagonal do bispo, a torre, e ela está solta.
? Rei preto em g8, dama preta em g4, e a sua torre pode chegar a g1. Nada entre eles. Que golpe é? | Cravada: a dama está na frente do rei / Espeto: o rei está na frente / Garfo | A dama não pode sair da coluna “g”. Ela pode capturar a torre, então confira antes se a torre está protegida.
#4.8
Compare dois jeitos de jogar o mesmo final. No primeiro, a pessoa dá xeque em qualquer fileira, e o rei passeia. No segundo, cada xeque empurra o rei uma fileira para cima, sem volta. O segundo termina em poucos lances, porque a parede nunca se abre.
> 3k4/7R/R7/8/8/8/8/6K1|a6a8 h7|O último passo. Uma torre está na fileira 7 e fecha a linha. O rei preto está na borda. A outra torre só precisa de um lance.
! = | a6a8 | Dê o mate. | A torre de h7 fecha a fileira 7, e a de a8 ataca a fileira 8. O seu rei nem precisou se mexer.
#4.13
Vale entender por que as pretas caíram no golpe. Elas viram uma dama de graça e capturaram na hora. Faltou a pergunta que você já conhece: por que o adversário deixou isso? Quando a oferta é grande demais, gaste mais tempo, não menos.
? O adversário deixa a dama para você capturar. Qual é a ordem certa? | Procurar os xeques dele depois da captura e só então decidir / Capturar e pensar depois / Recusar sempre | Muitas vezes é descuido mesmo, e a captura ganha a partida. Você só precisa de alguns segundos para ter certeza.
#4.14
> 4k3/8/8/8/8/2N5/8/r3K2R|a1h1|Revise também o que fazer do lado que sofre. Aqui o seu rei levou um xeque na primeira fileira, com a torre atrás. Antes de aceitar a perda, procure um lance que bloqueie.
Os três golpes de linha deste nível têm a mesma origem: duas peças alinhadas. Por isso, a pergunta “quem está na mesma linha?” serve para atacar e para defender. Faça-a depois de cada lance seu também, olhando para o seu rei e a sua dama.
! 4k3/8/8/8/8/2N5/8/r3K2R | c3d1 | Bloqueie o xeque com uma peça que continue protegida. | O cavalo em d1 está protegido pelo rei. O espeto deixou de existir, e a sua torre está a salvo.
#4.10 <
No Londres, quando o centro estiver firme, procure uma cravada. O seu bispo de f4 pode ir a g5 e prender o cavalo preto na frente da dama. Depois ataque esse cavalo de novo, com outro cavalo em e5 ou e4. Uma ideia por vez, sem pressa.
#4.15 <
Contra este chefe, confira as linhas a cada lance: meu rei, minha dama e minhas torres estão alinhados com um bispo ou uma torre dele? Se estiverem, saia da linha antes do golpe. Faça o roque cedo. E feche diagonais com peões bem apoiados, porque bispos sem caminho não assustam ninguém.
#2.5 <<
{valores}Este quadro mostra quantos peões vale cada peça. Um cavalo ou um bispo vale três. Uma torre vale cinco. A dama vale nove. O rei fica fora da conta, porque, sem ele, a partida acaba.
Use o quadro para decidir trocas. Some o que você entrega e o que recebe. Cavalo por bispo: três por três, troca igual. Torre por cavalo: você entrega cinco e recebe três, então perde dois. Duas torres por uma dama: dez por nove, quase igual.
? Você pode entregar um cavalo e receber uma torre. Vale a pena? | Sim: entrego 3 e recebo 5 / Não: o cavalo vale mais / É uma troca igual | Trocar um cavalo ou um bispo por uma torre se chama <b>ganhar a qualidade</b>. São dois pontos de vantagem.
#5.1
> 5rk1/5ppp/8/8/8/2B5/8/Q5K1|c3g7 a1c3|Treine a imagem com esta posição. O bispo captura em g7. Guarde na cabeça: o peão sumiu, o bispo está em g7, a dama continua em a1. Se o rei capturar o bispo, a diagonal da dama fica aberta ou fechada?
? 5rk1/5ppp/8/8/8/2B5/8/Q5K1 | Depois de o bispo capturar em g7 e o rei capturar de volta, a sua dama dá xeque? | Sim: a diagonal de a1 a g7 ficou livre / Não: o bispo ainda está em c3 / Não: há um peão em f6 | O engano mais comum é esquecer que a casa de onde a peça saiu ficou vazia. Ao imaginar um lance, esvazie a casa antiga antes de preencher a nova.
Um treino de dois minutos por dia: olhe uma posição, escolha um lance de cada lado, feche os olhos e diga onde está cada peça que se mexeu. Depois confira. A imagem começa borrada e vai firmando com os dias.
#5.2
> 6k1/5pp1/7p/7Q/8/8/1B4PP/6K1|h5f7 b2g7|Fechar fuga também pode ser trabalho de uma peça distante. Um bispo em uma diagonal longa vigia casas perto do rei sem sair do lugar. Procure sempre quem, lá de trás, já está ajudando.
! 5rk1/5ppp/8/6N1/8/3Q4/6PP/6K1 | d3h7 | O rei preto agora tem a própria torre em f8. Veja o que mudou e dê o mate. | A torre ocupa a casa por onde o rei fugiria. Peças do próprio adversário também fecham casas.
Antes de um ataque, faça o mapa do rei: liste as casas vizinhas e diga quem fecha cada uma. Pode ser uma peça sua, um peão dele ou a borda. A casa que sobrar sem dono é por onde ele vai escapar, e é nela que você precisa trabalhar.
#5.3
Nem todo lance precisa de cálculo longo. Calcule quando houver xeques, capturas ou ameaças fortes para algum dos lados. Em posição calma, pense em planos. Gastar energia calculando onde nada acontece deixa você cansado para a hora que importa.
? Em um cálculo, o adversário tem uma resposta que você não sabe avaliar. O que fazer? | Parar ali, olhar a posição final e comparar os dois lados / Ignorar essa resposta / Jogar mesmo assim | No fim de cada linha, faça um retrato: quem tem mais peças, qual rei está em perigo, de quem é a vez. Se você não gosta do retrato, procure outro caminho.
> r5k1/5ppp/8/8/3n4/7P/5PP1/3R2K1|d1d4 a8a1 h2|Volte à posição do começo com uma mudança: o peão branco está em h3. Agora a captura em d4 é boa. A torre preta dá xeque em a1, o seu rei vai a h2, e a partida continua com um cavalo a mais. Um detalhe mudou a resposta.
#5.4
> 3rk3/8/8/8/3N4/8/8/3RK3|d1d8 d4|Para criar um ataque descoberto, procure três peças na mesma linha: uma sua que ataca de longe, outra sua no meio e um alvo do outro lado. Aqui estão a sua torre, o seu cavalo e a torre preta.
! 3q2k1/5ppp/8/8/8/3B4/5PPP/3R2K1 | d3h7;g8h7 | A sua torre aponta para a dama preta, com o bispo no meio. Tire o bispo da frente com xeque. | O xeque obrigou o rei a responder. A dama ficou sozinha na frente da torre.
! = | d1d8 | Receba o prêmio. | Você deu um bispo e ganhou uma dama e um peão. Se o bispo tivesse saído sem xeque, a dama fugiria.
Pense também na defesa. Se um bispo ou uma torre do adversário aponta para a sua dama com uma única peça no meio, não deixe a dama ali só porque “está bloqueado”. Essa peça pode sair com xeque a qualquer momento, e a dama cai.
#5.5
> 8/8/8/4k3/R7/4K3/8/8|a4 h4 e4|Depois de fechar a fileira 4, traga o seu rei. O rei preto tenta atacar a torre ou ficar no centro. Quando ele encostar na torre, leve-a para o outro lado da mesma fileira, como você fez com as duas torres.
> 8/8/3k4/8/R2K4/8/8/8|a4a5|Quando os reis ficam frente a frente e é a sua vez, dê o xeque de lado. O rei preto não pode avançar nem ficar. Só lhe resta recuar uma fileira. Foi assim que ele perdeu espaço.
! 3k4/8/3K4/8/8/8/8/R7 | a1a8 | O rei preto recuou várias vezes e chegou à borda. Os reis estão frente a frente, e é a sua vez. | O método tem só três movimentos: fechar, aproximar e dar o xeque quando os reis ficam de frente. Repita até a borda.
Se os reis não ficam de frente na sua vez, gaste um lance com a torre, sem sair da fileira. Isso se chama lance de espera. Em nenhum momento tenha pressa: você tem 50 lances, e este mate precisa de no máximo 16.
#5.6
Como saber se vale entregar tanto material? Anderssen tinha três sinais. As peças pretas estavam em casa ou longe. O rei preto não tinha para onde ir. E cada lance dele era um xeque ou uma ameaça de mate, então as pretas nunca tiveram um lance livre.
? Você entregou duas peças e percebe que o próximo lance não é xeque nem ameaça. Qual é o risco? | O adversário usa o lance livre para se defender / Nenhum / A partida empata | Um ataque com menos material vive de tempo. Se o adversário ganha um lance de folga, ele traz uma defesa ou troca as damas, e as peças que você deu fazem falta.
Hoje, com computadores, sabemos que as pretas tinham defesas melhores nessa partida. Isso não tira a beleza dela. Mostra que, no tabuleiro, encontrar a defesa certa sob pressão é difícil, e que quem ataca bem cria muitas chances de erro.
#5.7
> GDA|d1f3 a8|Veja por que é ruim segurar o peão. As pretas capturaram em c4 e tentaram protegê-lo com b5 e c6. As brancas atacaram com o peão da coluna “a” e trocaram. Agora a torre de a8 está na mesma diagonal que a casa f3.
! = | d1f3 | Ataque a torre de a8 com a dama. | A torre não tem para onde ir, e nenhuma peça entra no meio sem prejuízo. As pretas vão perder uma peça para salvá-la. Tudo por causa de um peão.
Depois do Gambito da Dama, as posições costumam ser calmas. As brancas têm um pouco mais de espaço e a coluna “c” para as torres. O plano é desenvolver cavalos e bispos, fazer o roque e só então pensar em avançar no centro com e4.
#5.8
> 2q3k1/5ppp/8/8/2N5/8/5PPP/2R1Q1K1|c1c8 c4|Outra vez a mesma linha: torre, cavalo, dama preta. Liste os pulos do cavalo e veja o que cada um ataca. Um pulo que dá xeque costuma ser o melhor, porque prende o adversário a uma resposta.
! = | c4d6,c4b6 | Abra a linha e ataque a dama também com o cavalo. | De b6 ou de d6, o cavalo ataca c8 junto com a torre. Ela até pode capturar a torre de c1, mas a sua dama captura de volta, e você troca uma torre por uma dama.
Essa última observação é importante. Em um ataque descoberto sobre a dama, ela às vezes captura a peça que a ataca. Antes de jogar, veja se a sua torre ou o seu bispo está protegido na casa de onde ataca.
#5.9
> 2rr2k1/5ppp/8/8/8/8/2RR1PPP/6K1|d2d8 c2c8|Faça a conta antes de tocar nas peças. Duas torres suas, duas torres pretas, e cada torre preta protege a outra. Se você capturar em d8, a torre de c8 captura de volta e sai da coluna “c”. O que acontece com c8 e d8 depois?
! = | d2d8;c8d8 | Comece capturando em d8. | A torre de c8 capturou. A última fileira tem só um defensor agora.
? = | A sua torre de c2 pode entrar em c8. É mate? | Não: a torre de d8 captura em c8 / Sim / Só com a dama | O defensor continua vigiando a fileira. Aqui a troca apenas igualou. Para haver mate, você precisaria de mais um atacante na coluna certa. Contar evita entregar uma torre.
#5.11
> 4k3/8/8/8/4B3/8/8/K3R3|e4c6 e4g6 e1e8|Veja o xeque duplo com o bispo. Ele está na frente da torre, na coluna do rei preto. Se sair para uma diagonal que também alcance o rei, são dois xeques.
! = | e4c6,e4g6 | Dê o xeque duplo. | O bispo ataca pela diagonal, e a torre, pela coluna. O rei tem de andar, mesmo que o bispo possa ser capturado por outra peça.
Quando um xeque duplo estiver disponível, escolha com calma a casa. Como o adversário é obrigado a mover o rei, você sabe como ele vai responder e pode levar a peça ao melhor lugar, até a uma casa atacada.
#5.12
> 5rk1/5pRp/5B2/8/8/8/5PPP/6K1 b|g7|O moinho funciona porque o rei só tem duas casas. Da casa g8, ele leva xeque da torre e vai para o canto. Do canto, leva xeque do bispo e volta. Enquanto isso, a torre visita todas as casas da fileira 7.
? No moinho, a cada volta você pode capturar uma peça diferente. Quando deve parar? | Quando a próxima captura valer menos do que outro lance / Na primeira volta / Nunca | Capture tudo o que for de graça, mas continue procurando o mate. Às vezes, depois de limpar a fileira 7, existe algo melhor do que mais um peão.
Como montar um moinho? Você precisa de um bispo na diagonal longa, uma torre na sétima fileira ao lado do rei e um rei preso no canto. É raro, mas metade dele já serve: um único ataque descoberto com captura ganha material.
#5.10 <
Antes da partida, combine um freio com você mesmo: depois de escolher o lance, tire a mão e olhe uma última vez para o seu rei, para a sua dama e para a casa de chegada. É nesse instante que se descobre a maioria dos descuidos, e ele custa cinco segundos.
Se o computador fizer um lance estranho, não suponha que seja erro. Faça a pergunta de sempre: o que ele ataca agora? O que deixou solto? Só depois pense no seu plano.
#5.13
> 5rk1/5ppp/8/3n4/8/8/1B3PPP/R2Q2K1|d1d5|Experimente a pergunta nesta posição. Se você pudesse jogar duas vezes, o que faria? Capturar em d5, talvez. Mas ela já pode ser capturada agora: o cavalo está sem defesa. Às vezes a pergunta mostra que o lance já existe.
! = | d1d5 | Jogue. | Um cavalo de graça. Antes de sonhar com dois lances, confira sempre o que um lance já resolve.
Outros jeitos de destravar: olhe a posição do lado do adversário e pergunte de que lance ele tem medo. Ou escolha a peça dele que mais atrapalha e imagine o tabuleiro sem ela. Essas perguntas levam o olho a lugares que ele estava evitando.
#5.15 <
Morphy, que você conheceu na revisão, seguia três regras na abertura: um lance para cada peça, roque cedo e torres nas colunas abertas. Contra este chefe, faça o mesmo. Se ele atacar antes de desenvolver, defenda com calma e guarde o seu tempo: um ataque precoce costuma se desfazer sozinho.
#6.1
> r1bqkbnr/pppp1ppp/2n5/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR|h5|Veja um começo que quebra essas regras. As brancas saíram logo com a dama. Ela ataca e5 e f7, e parece forte. Mas cada peça preta que sair pode atacá-la, e as brancas vão gastar lances fugindo.
? = | Por que tirar a dama cedo costuma ser ruim? | Ela vale muito e foge de qualquer peça que a ataque / A regra proíbe / Ela anda pouco | Enquanto a dama foge, o adversário põe uma peça nova em jogo a cada lance. Deixe-a para depois dos cavalos, dos bispos e do roque.
Um roteiro que serve em quase qualquer partida: um peão no centro, um cavalo, o outro cavalo, um bispo, o roque. Depois o outro bispo, a dama um passo à frente e as torres nas colunas do centro. Mude a ordem se houver um perigo ou um presente no caminho.
#6.2
> RUYM|d2d4 b3f7|Esta é a posição principal da Ruy López, jogada milhares de vezes. As brancas vão avançar o peão da dama para d4, apoiado pelo de c3. O bispo de b3 olha para f7. As pretas têm peões avançados do lado da dama e vão lutar ali.
? = | Por que as brancas jogaram c3 antes de d4? | Para ter um peão no centro depois da troca / Para fechar a dama / Para dar xeque | É a mesma ideia da Italiana. Se as pretas capturarem em d4, o peão de c3 captura de volta. Um motivo entendido serve em mais de uma abertura.
Um erro comum nas brancas é trocar o bispo pelo cavalo cedo e sem razão. Dois bispos juntos costumam valer um pouco mais do que bispo e cavalo, principalmente quando o centro abre. Troque quando receber algo por isso, como deixar o adversário com dois peões na mesma coluna, os peões dobrados.
#6.3
> 6k1/5ppp/8/8/n7/2P5/1PP2PPP/2B3K1|a4b2 a4c3 a4b6 a4c5|Cavalos na borda também correm perigo. De a4, este cavalo tem só quatro casas, e duas estão vigiadas ou ocupadas por peões brancos. Mais um lance seu na hora certa, e ele não sai mais.
Para prender uma peça, conte as saídas dela e feche uma por lance. A última fechada deve vir com ataque. E faça o mesmo com as suas: antes de levar um bispo ou um cavalo para longe, conte quantas saídas ele terá lá.
? Uma peça sua ficou presa e vai ser perdida. O que fazer? | Vendê-la caro: capturar um peão ou outra peça antes / Abandonar / Esperar a captura | Se a perda é certa, tire algum proveito. Um peão, um xeque, a destruição do abrigo do rei: qualquer coisa é melhor do que nada.
#6.4
> r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR|c4 e4|O truque aparece em várias aberturas. Reconheça o desenho: bispo branco em c4, peão branco em e4, cavalo branco em c3. Sempre que os três estiverem assim e o seu cavalo estiver em f6, confira a captura em e4.
? As brancas não capturaram de volta em e4. Em vez disso, capturaram em f7 com o bispo, dando xeque. Foi bom para elas? | Não muito: o seu rei captura, e o centro é seu / Sim, ganham na hora / É mate | O seu rei perde o roque, mas as brancas gastaram o bispo ativo. Com dois peões fortes no centro, você fica bem. Não se assuste com um xeque sem continuação.
Antes de usar um truque desses, conte o material até o fim: dou um cavalo, ganho um peão, faço o garfo, recupero a peça. Resultado: um peão por um peão, e o centro melhor para mim. Se a conta não fecha, o truque não vale.
#6.5
> ESC|a5|A Escandinava montada. A dama preta está em a5, o cavalo em f6, o bispo em f5 e um peão em c6. A casa c7 ou d8 espera a dama, se ela for atacada. Falta jogar e6, tirar o bispo de f8 e fazer o roque.
? = | Para que serve o peão em c6 nesta posição? | Abre um caminho de volta para a dama e vigia d5 / Ataca a dama branca / Prende o bispo | A dama que sai cedo precisa de uma porta de volta. Sem o peão em c6, um bispo ou um cavalo branco poderia fechá-la.
O preço desta defesa é o tempo: a dama anda duas vezes no começo. O ganho é uma posição firme, com o bispo de c8 livre. Jogue sem ambição nos primeiros dez lances, complete o desenvolvimento e só depois procure o ataque.
#6.6
> r1bqk2r/ppp1bppp/2n2n2/3pp1B1/3P4/2N1PN2/PPP2PPP/R2QKB1R|g5f6 e7f6|A cravada some quando o adversário põe uma peça no meio. Aqui o bispo preto de e7 está entre o cavalo e a dama. O seu bispo ainda pode trocar em f6, mas o cavalo já não está preso.
Quando vale trocar o bispo pelo cavalo cravado? Quando a troca estraga os peões dele, abrindo a coluna ao lado do rei, ou quando tira o último defensor de uma casa importante. Se nada disso acontece, mantenha a pressão e deixe o adversário gastar lances para se soltar.
? O adversário atacou o seu bispo de g5 com o peão em h6. Quais são as duas respostas normais? | Recuar para h4, mantendo a cravada, ou trocar em f6 / Deixar o bispo ser capturado / Avançar o peão da dama | Em h4, o bispo continua prendendo o cavalo. Cuidado apenas com o peão da coluna “g”, que pode expulsá-lo de novo.
#6.7
Nem todo peão em b2 está envenenado. Às vezes o adversário só se distraiu, e a dama entra, captura e volta tranquila. A diferença não está no peão. Está no caminho de volta.
Para saber se a dama pode sair, conte as casas livres dela depois da captura e veja quais o adversário vigia ou pode vigiar com um lance. Se sobrarem duas ou mais boas, pode ir. Se sobrar uma, pense no lance que a fecha. É esse que ele vai jogar.
#6.8
> 8/8/8/8/4k3/8/3Q4/6K1|d2|A dama está a um pulo de cavalo do rei: duas casas para cima e uma para o lado. De onde está, ela fecha a coluna “d” e a diagonal. Siga o rei: para onde ele for, repita a mesma distância.
! 4k3/8/8/4K3/8/8/1Q6/8 | e5e6 | O rei preto já está na borda. Agora é a vez do seu rei chegar perto. Ponha-o na frente do rei preto. | O rei preto ainda tem casas dos lados, então não há afogamento. No próximo lance, a dama dá o mate.
> 3k4/8/4K3/8/8/8/1Q6/8|b2b8 b2d4|O rei preto foi para d8. Procure a casa em que a dama encosta nele, protegida pelo seu rei, ou ataca a fileira inteira com a saída fechada.
! = | b2b8 | Dê xeque na última fileira? Veja antes se a casa de fuga está fechada: o seu rei vigia d7 e e7, e a dama cuida de c7. | O rei fica sem casas: c7 é da dama, e d7 e e7 são do seu rei. É mate.
#6.9
> GDR|c1 c4 d7|O Gambito Recusado depois de alguns lances. As pretas têm uma posição sem buracos, com o rei seguro. As brancas têm um pouco mais de espaço e a torre na coluna “c”. Ninguém tem pressa.
? = | Qual é a peça preta com mais dificuldade para entrar no jogo? | O bispo de c8 / O cavalo de f6 / O bispo de e7 | Os peões de e6 e d5 fecham a diagonal dele. Os planos das pretas quase sempre buscam soltá-lo: com b6 e a saída por b7, ou com uma captura em c4 seguida de avanço no centro.
> GDE|a1b1 b2b4 b4b5|Às vezes as brancas trocam em d5 logo cedo. Depois avançam os peões do lado da dama até b5, para quebrar a cadeia preta. Um grupo menor de peões atacando um maior se chama <b>ataque de minoria</b>. Ele deixa um peão fraco em c6.
#6.11
Todo sacrifício de atração precisa de um segundo lance concreto. Escreva na cabeça: “ofereço aqui, ele captura, e então eu jogo tal lance”. Se a frase não tiver fim, a oferta é só um presente.
! 6k1/6p1/3q4/6N1/8/8/5PP1/6KR | h1h8;g8h8 | Agora jogue o exemplo. Atraia o rei. | O rei foi obrigado a capturar: não havia outra casa nem jeito de bloquear.
! = | g5f7 | Dê o garfo. | O cavalo ataca o rei em h8 e a dama em d6. Você deu uma torre e vai ganhar a dama.
#6.12
> r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR|h5f7 f6h5|Aqui as pretas erraram: atacaram a dama com o cavalo em f6, mas esqueceram de f7. É a vez das brancas.
! = | h5f7 | Veja o que acontece quando ninguém defende f7. | O bispo de c4 protege a dama, e o rei não tem saída. Por isso a defesa certa era g6, ou a dama preta em e7 ou f6.
Usar este golpe contra quem não o conhece dá vitórias rápidas, mas ensina pouco. Contra quem sabe se defender, você fica com a dama exposta e as peças em casa. Aprenda-o para reconhecê-lo, e nas suas partidas prefira desenvolver.
#6.10 <
Se sair da abertura com uma vantagem, qual é o próximo passo? Procure uma coluna aberta para as torres, uma casa no centro onde nenhum peão ataque o seu cavalo e um alvo para atacar. Se não achar nada disso, melhore a pior peça. A abertura entrega o bastão, e o meio-jogo continua a corrida.
#6.13
> r3k2r/8/8/8/8/8/8/R3K2R|e1g1 e1c1|Algumas dúvidas comuns sobre o roque. A torre pode estar atacada? Pode. A torre pode passar por uma casa atacada? Pode, e isso só acontece no roque grande, na casa b1. A proibição vale para o rei.
? Seu rei levou um xeque no lance 5 e você bloqueou com um bispo. O rei não se mexeu. Ainda pode fazer o roque mais tarde? | Sim, porque o rei não andou / Não, o xeque tira o direito / Só o roque grande | O que tira o direito é mover o rei ou a torre. Um xeque só impede enquanto durar.
Para qual lado fazer? O roque pequeno é mais rápido e costuma ser mais seguro. O grande põe a torre direto na coluna “d” e é mais ativo, mas deixa o peão de a2 sem defesa. Olhe onde o adversário tem mais peças apontadas e vá para o outro lado.
#6.14
> RUYM|c1 b1 d1|Confira o fim da abertura nesta posição. Faltam o bispo de c1 e o cavalo de b1. O rei está protegido, e a torre já foi para a coluna “e”. As torres ainda não se enxergam: a abertura está quase pronta, mas não terminou.
Depois do último lance de desenvolvimento, pare e faça um plano curto. Onde tenho mais espaço? Que peão do adversário está mais fraco? Que peça minha trabalha menos? Escolha uma resposta e jogue dois ou três lances por ela. Um plano simples é melhor do que nenhum.
? Você terminou a abertura com o rei seguro e as peças fora de casa. O adversário ainda não fez o roque. O que isso sugere? | Abrir o centro, para atacar o rei dele / Fechar tudo / Trocar todas as peças | Linhas abertas favorecem quem está mais desenvolvido. Um rei parado no meio sofre quando os peões do centro desaparecem.
#6.15 <
Neste nível você conheceu nomes: Ruy López, Escandinava, Gambito Recusado. Os nomes ajudam a conversar, mas o que ganha partidas são os motivos. Em cada lance de abertura contra este chefe, diga o motivo em voz baixa: centro, desenvolvimento ou rei. Se não couber em nenhum dos três, escolha outro lance.
Se ele tirar a dama cedo, ataque-a com peças que você já queria desenvolver. Se ele demorar a fazer o roque, abra o centro. Se ele jogar tudo certo, aceite uma posição igual e continue com calma no meio-jogo.
#7.1
> 8/8/8/3k4/8/3K4/3P4/8|d3 d5 d4|Por que a oposição é tão importante? Porque o rei que cede abre um lado inteiro. O rei que avança entra por esse lado e chega às casas à frente do peão. No final, uma casa de diferença separa a vitória do empate.
! 8/8/4k3/8/8/3K4/3P4/8 | d3e4 | É a sua vez, e o rei preto está em e6. Pegue a oposição: fique na mesma coluna dele, com uma casa no meio. | Os reis estão frente a frente, em e4 e e6, e as pretas têm de sair. Você conseguiu a oposição antes de mover o peão.
Um teste rápido para a oposição: os reis estão na mesma coluna, com uma casa entre eles, e é a vez do adversário? Então ela é sua. Se for a sua vez, ela é dele. Nesse caso, um lance de peão de reserva pode trocar a vez a seu favor.
#7.2
> 8/8/8/3k4/3P4/3K4/8/8|d4 d5|Veja o que não fazer. As brancas avançaram o peão cedo, e o rei ficou atrás dele. O rei preto está parado na frente do peão. Com defesa correta, isto é empate, mesmo com um peão a mais.
? = | O que faltou às brancas? | Levar o rei para a frente do peão antes de avançá-lo / Dar mais xeques / Trocar o peão | O rei abre o caminho, e o peão vem atrás. Quando o peão vai primeiro, o rei adversário estaciona na frente e não sai mais.
> 4k3/8/4K3/4P3/8/8/8/8|e6 e8|Uma exceção boa de saber: se o seu rei chega à fileira 6 na frente do peão, você ganha com qualquer um na vez. As casas à frente dele já estão dominadas.
! 4k3/8/4K3/4P3/8/8/8/8 | e6d6,e6f6;e8d8 | Mostre como. É a sua vez, e o rei preto está de frente. Desvie para um lado. | O rei preto teve de escolher um lado, e o peão já pode avançar com o seu rei ao lado dele.
#7.3
> 8/8/8/P7/8/8/8/K5k1|a5a8 a8d8 d8d5|Desenhe o quadrado. O peão está em a5 e faltam três casas até a8. Conte três colunas para a direita: chega em d. O quadrado vai de a5 a d8. Se o rei preto entrar nele na vez dele, alcança o peão.
Duas exceções para não errar a conta. Um peão que ainda está na casa inicial anda duas casas no primeiro lance, então conte o quadrado a partir da fileira 3. E, se houver uma peça ou um peão no caminho do rei, ele pode precisar de um lance a mais.
? 8/7k/8/8/P7/8/8/K7 | O peão está em a4, e o rei preto em h7. É a vez das brancas. O rei alcança? O quadrado vai até a coluna “e”. | Não, está longe demais / Sim, com folga / Só se o rei branco ajudar | O peão anda, e o quadrado diminui a cada lance. O rei preto precisaria já estar perto da coluna “e”.
#7.4
> 8/5P1k/8/6K1/8/8/8/8|f7f8 h7|Antes de pedir a dama, olhe o rei preto em h7. Se você promover a dama em f8, ele terá algum lance? As casas g8, h8, g7, g6 e h6 estão vigiadas. Ele não está em xeque e não pode andar.
! = | f7f8r | Promova à peça que ganha sem afogar. | Com a torre, a casa g7 fica livre para o rei preto, e a partida continua. Torre e rei contra rei você já sabe ganhar.
Na prática, a dama é a escolha certa em quase todas as partidas. Pare para pensar apenas em dois casos: quando o rei adversário tem poucas casas, pelo risco de afogamento, e quando um cavalo na casa de promoção daria xeque.
#7.5
> 8/5k2/8/P7/8/8/6K1/R7|a1a5 a5a6|Atrás do peão, a torre protege a casa em que ele está e todas as que ele vai deixar para trás. Na frente do peão, acontece o contrário: cada avanço tira uma casa da torre, até ela não poder mais sair.
Regra para decorar: torres ficam <b>atrás</b> dos peões passados, os seus e os do adversário. Foi o alemão Tarrasch quem a deixou famosa. Há exceções, mas, se você não tiver tempo de calcular, siga a regra e raramente vai errar.
? 8/8/8/7k/p7/8/3R2K1/8 | O peão preto de a4 quer chegar a a1. Onde a sua torre fica melhor? | Atrás dele, na coluna “a”, longe do peão / Na frente, colada nele / No canto oposto | Por trás, ela ataca o peão o tempo todo e ganha espaço quando ele anda. O adversário terá de usar outra peça para protegê-lo.
#7.6
> 3k4/R7/8/3K4/8/8/8/8|a7 d5d6|O rei preto está na borda e não pode descer, porque a torre fecha a fileira 7. O seu rei avança para d6, e os reis ficam frente a frente. Mas é a vez das pretas.
! = | d5d6;d8e8 | Avance o rei. | O rei preto saiu para o lado. Ainda não é hora do xeque.
! = | d6e6;e8f8 | Siga o rei preto, ficando de frente para ele. | Ele continua fugindo para o lado, e o tabuleiro está acabando.
! = | e6f6;f8g8 | De novo. | Falta pouco: quando ele chegar ao canto, terá de voltar para a frente do seu rei.
! = | f6g6;g8h8 | Mais uma vez, de frente. | O rei preto entrou no canto e não tem mais para onde fugir.
! = | a7a8 | Agora sim: dê o xeque na última fileira. | É mate. O seu rei fechou as casas da fileira 7, e a torre atacou a última. Se o rei preto tivesse voltado pelo outro lado, bastaria continuar de frente para ele até chegar a este mesmo desenho.
#7.7
> 8/5k2/8/p7/P3K3/8/5P2/8|f2f4 a5|Um peão passado também serve de isca. Aqui o peão de f2 obriga o rei preto a ficar perto. Enquanto ele cuida desse peão, o seu rei vai até o outro lado e captura o de a5. Isso se chama <b>peão passado distante</b>.
? = | Por que o peão de f2 vale tanto, mesmo sem virar dama? | Ele puxa o rei preto para longe do outro lado / Ele dá xeque-mate / Ele vale três pontos | O rei não pode estar em dois lugares. Você entrega um peão e ganha outro com o seu rei muito mais perto.
Para criar um peão passado, avance onde você tem <b>mais peões</b> do que o adversário. Comece pelo peão que não tem nenhum peão inimigo na frente. Ele se chama candidato, e os vizinhos servem para apoiá-lo.
#7.8
> 8/p6k/8/8/8/8/6KP/8|h2h8 a7a1|Ao contar, lembre do primeiro passo duplo. De h2 a h8 são seis casas, mas só cinco lances. De a7 a a1 também são cinco. Com a contagem igual, decide quem joga primeiro e onde está cada rei.
Depois de contar, olhe duas coisas. A minha dama nova dá xeque ao chegar? Se der, ganho mais um lance. A dama dele, quando nascer, vai estar atacada pela minha? As duas pontas opostas da mesma diagonal, a1 e h8, são o caso clássico: quem chega primeiro captura a outra.
? 7Q/8/8/2k5/8/8/p5K1/8 b | Seu peão acabou de chegar a h8 e virou dama. O peão preto está em a2 e vai para a1 no próximo lance. O que acontece? | A minha dama captura a dele pela diagonal / Empate / A dele captura a minha | A diagonal de a1 a h8 liga os dois cantos. Como é a sua vez depois da promoção dele, você captura primeiro.
#7.9 <
Para chegar a um bom final, troque com critério. Com vantagem de material, troque <b>peças</b> e guarde <b>peões</b>. Em desvantagem, faça o contrário: troque peões e guarde peças, porque sem peões o adversário pode ficar sem como ganhar.
#7.10
> 8/8/8/8/8/5k2/6p1/6K1|g1 f3|Cuidado com o afogamento, porque nos finais ele está sempre por perto. Aqui é a vez das brancas, e o rei branco ainda pode ir para h2. Se nem essa casa estivesse livre, ele não teria nenhum lance, e a partida acabaria empatada.
Ao ganhar um final de dama, use a dama para duas coisas ao mesmo tempo: proteger o peão que avança e cobrir o seu rei dos xeques. O centro do tabuleiro é o melhor lugar para ela. Dali alcança quase tudo.
? O adversário dá xeques sem parar com a dama. Onde o seu rei se esconde melhor? | Perto do rei adversário ou atrás de peões, para responder com xeque ou troca / No canto, longe de tudo / No meio, sem nada em volta | Quando o seu rei está na mesma linha que o dele, bloquear com a sua dama pode dar xeque e forçar a troca. É o jeito clássico de acabar com a série.
#7.12
> 8/8/8/3k4/8/4K3/3P4/8|e3d3|É a sua vez. Primeiro ponha o rei de frente para o outro, em d3. Assim as pretas precisam jogar e ceder. O peão de d2 fica parado de propósito: o lance dele é uma reserva, para o dia em que você precisar passar a vez.
! 8/8/3k4/8/3K4/8/3P4/8 | d2d3 | Os reis estão frente a frente, mas é a sua vez, e isso é ruim. Passe a vez sem sair do lugar. | O peão andou uma casa, e agora as pretas têm de ceder. Um lance de reserva valeu a partida.
Por isso, não avance peões no final sem motivo. Cada lance de peão é uma ficha que só pode ser gasta uma vez. Nos finais de peões, quem tem mais fichas na hora certa costuma ganhar.
#7.13
Mesmo com poucas peças, os golpes continuam existindo: garfos, cravadas e espetos. Nos finais eles decidem na hora, porque não sobra nada para compensar a perda. Antes de pensar em planos, confira os xeques e as capturas dos dois lados.
Para escolher trocas, imagine o tabuleiro depois delas. Só com reis e peões, ganha quem tem o peão passado ou o rei mais ativo. Com torres, o lado pior empata muitas vezes. Com bispos de cores opostas, também. Se você está ganhando, prefira o final de peões.
? Você tem um peão a mais, e cada lado tem uma torre. Dá para trocar as torres e chegar a um final de peões ganho. Você troca? | Sim, se conferi que o final de peões ganha / Não, nunca troque torres / Tanto faz | A troca é definitiva. Conte os lances do final de peões antes de fazê-la. Se ganha, a partida fica muito mais simples.
#7.15 <
Seu guia de final em quatro passos. Traga o rei para o centro assim que as damas saírem. Ponha as torres atrás dos peões passados. Crie um peão passado onde você tem mais peões. E, antes de cada avanço, conte os lances dos dois lados. Foi assim que Capablanca ganhou dezenas de partidas que pareciam empatadas.
#7.14
> 8/8/8/p1k5/P7/1K6/8/8|b3 c5 a5|Capablanca aconselhava estudar o xadrez de trás para a frente: primeiro os finais, depois o meio-jogo, por último a abertura. O motivo é simples. Em um final há poucas peças, e dá para entender o que cada uma faz de verdade.
Quem conhece finais joga melhor o meio-jogo, porque sabe para onde quer ir. Você olha uma troca e já vê o resultado: esse final eu ganho, aquele eu empato. Sem isso, trocar peças é um salto no escuro.
#8.1
> 3r2k1/1P3ppp/8/8/8/8/5PPP/2R3K1|b7b8 d8b8|Outro desvio, agora com um peão. O seu está em b7, a um passo de virar dama. A torre preta de d8 vigia a casa b8. Se o peão avançar já, será capturado. De novo, um único defensor segura tudo.
Repita o raciocínio. O que eu quero? Promover. Quem impede? A torre de d8. Como tiro a torre dali? Oferecendo alguma coisa que ela seja obrigada a capturar, de preferência com xeque ou com ameaça de ganhar material.
! 3r2k1/1P3ppp/8/8/8/8/5PPP/2R3K1 | c1c8;d8c8 | Ofereça a sua torre no lugar certo. | A torre preta capturou e foi parar em c8, do lado do seu peão.
! = | b7c8q,b7c8r | Agora o peão tem dois caminhos. Escolha o que ganha mais. | O peão capturou a torre, virou dama e deu mate no corredor. Se a torre preta não aceitasse a oferta, você a capturaria em d8, também ganhando.
O erro mais comum no desvio é fazer a oferta sem conferir se ela pode ser recusada. Pergunte sempre: e se o adversário ignorar? Se ignorar também for ruim para ele, o desvio é bom. Se ele tiver um lance tranquilo, você acabou de dar uma peça.
? Você oferece uma torre para desviar a dama preta. Ela pode recusar e dar xeque em você. O que fazer antes de jogar? | Calcular o que acontece depois desse xeque / Jogar e torcer / Oferecer a dama também | Ofertas que não são xeque deixam o adversário escolher. Por isso os melhores desvios vêm com xeque: ele não tem escolha.
#8.2
> 6k1/R4ppp/2q5/8/8/5N2/5PPP/6K1|f3e5 e5c6 e5f7|Chamar o rei também serve para ganhar material. Veja o cavalo de f3. Em e5, ele atacaria a dama de c6. Se o rei preto estivesse em f7, o mesmo pulo atacaria os dois.
A torre de a7 está ao lado desse plano: ela pode capturar em f7. O rei captura a torre e cai na casa que faltava. Você paga uma torre, ganha um peão e depois a dama. Na conta: dá 5, recebe 1 e mais 9.
? = | Antes de jogar a torre em f7, olhe o seu próprio rei. O que estraga a ideia nesta posição? | A dama preta dá xeque em c1, e o meu rei não tem saída / A torre vale mais do que a dama / O cavalo não chega a e5 | As pretas não são obrigadas a capturar a torre na hora. Aqui elas dariam mate pela primeira fileira. Com um peão seu em h3, o rei teria uma saída, e valeria a pena recalcular.
Existem três jeitos de chamar um rei. <b>Sacrificar com xeque</b>, e então ele é obrigado a capturar. <b>Tirar os peões</b> da frente dele. Ou <b>persegui-lo com xeques</b> até uma casa ruim. O primeiro é o mais seguro para calcular, porque deixa menos respostas.
E quando o seu rei é o chamado? Antes de capturar uma peça oferecida, imagine o seu rei na casa nova e procure os xeques que o adversário terá. Se forem muitos, e se houver outra resposta ao xeque, prefira a outra.
#8.3
Há três maneiras de tirar um defensor do caminho. <b>Capturar</b>, como você acabou de fazer. <b>Desviar</b>, obrigando-o a ir para outra casa. <b>Atacar</b>, para que ele precise fugir. Comece sempre pela captura, porque ela é a mais difícil de evitar.
> 2r3k1/5ppp/5n2/3b4/8/2N1B3/5PPP/3R2K1|c3d5 f6d5|Aqui o bispo preto de d5 é atacado pelo cavalo e pela torre: dois atacantes. Ele é defendido só pelo cavalo de f6. Dois contra um: dá para capturar direto, sem tirar ninguém do caminho.
! = | c3d5;f6d5 | Comece com a peça que vale menos. | O cavalo preto capturou de volta. Era o único defensor, e agora ele mesmo está em d5.
! = | d1d5 | Complete a conta. | Você capturou duas peças e perdeu uma. Contar primeiro evita complicar o que é simples.
Na partida, faça a ordem certa: primeiro conte atacantes e defensores. Se a conta já fecha, capture. Se falta um, procure trazer mais uma peça ou tirar um defensor. Só parta para sacrifícios quando nada disso bastar.
#8.4
> 6k1/5ppp/8/8/1b6/8/1r3PPP/R2R2K1|d1d8 b4f8|Peças sobrecarregadas aparecem em qualquer canto. Aqui o bispo preto de b4 é quem pode voltar para f8 e bloquear um xeque na última fileira. Enquanto cuidar disso, ele não serve para mais nada.
Como reconhecer uma peça com trabalho demais? Escolha cada peça do adversário e complete a frase: “ela está aqui para defender...”. Se a frase tem duas coisas ligadas por um “e”, achou. Agora ataque uma das duas e veja a outra cair.
! 3rr1k1/5ppp/8/8/8/4B3/3R1PPP/3R2K1 | d2d8;e8d8 | A torre de e8 defende a de d8 e também precisa ficar na última fileira. Você tem duas torres na coluna “d”. Comece. | A torre de e8 foi obrigada a entrar em d8.
! = | d1d8 | Termine. | Mate. Eram duas tarefas na mesma casa, e faltou uma peça para a segunda.
Do lado da defesa, a lição é dividir o trabalho. Se uma peça sua cuida de duas coisas, traga outra para assumir uma delas antes que o adversário perceba. Uma saída para o rei, com h3 ou h6, já tira a tarefa de vigiar a última fileira.
#8.5
Vamos dar preço às coisas que você recebe. Mate vale tudo. Material de volta se conta em pontos. Um ataque forte é mais difícil: compare quantas peças suas chegam ao rei e quantas do adversário conseguem defendê-lo. Se você tem duas a mais, costuma bastar.
> GRECO|d5 c4|O material não é a única medida. Nesta posição da Italiana, os dois lados têm o mesmo número de peças, mas repare na atividade. As brancas têm um peão no centro, o bispo ativo e estão prontas para o roque. O lado mais ativo pode pensar em sacrifícios; o outro, não.
? Você sacrificou um cavalo e ganhou dois peões, com o rei do adversário no meio do tabuleiro e sem poder fazer o roque. Como avaliar? | Estou um ponto atrás, mas com ataque: preciso jogar com energia / Estou perdendo / Está tudo igual | A conta dá 3 por 2. O ponto que falta você recebeu em tempo e em perigo para o rei dele. Se jogar devagar, essa vantagem desaparece, e o cavalo faz falta.
A maior parte dos sacrifícios dos problemas é do tipo calculado: poucos lances, todos forçados. Treine esses até ficar fácil. O outro tipo, em que você confia na posição sem ver o fim, vem com experiência. Não tenha pressa de usá-lo em partidas importantes.
Um teste antes de sacrificar. Diga o que você ganha. Diga qual é o seu próximo lance se o adversário aceitar. Diga qual é o seu próximo lance se ele recusar. Se você respondeu às três, jogue. Se travou em alguma, pense mais um pouco ou escolha um lance normal.
#8.6
> 5rk1/5ppp/8/8/8/2B5/1Q6/6K1|b2g7 c3g7|Outro caso: o bispo está na frente da dama na diagonal longa. A dama quer chegar a g7 protegida, mas quem chega primeiro é o bispo. Se ele sair com uma ameaça, a dama ganha a diagonal. A casa que ele deixa é que interessa.
A diferença entre <b>desocupação</b> e <b>ataque descoberto</b> é pequena. No ataque descoberto, a linha se abre e o ataque já acontece naquele lance. Na desocupação, a linha ou a casa fica livre para uma peça que ainda vai se mover. Nos dois, quem sai precisa criar um problema.
? A sua torre ocupa a casa de onde a sua dama daria mate. A torre pode sair com xeque ou pode recuar sem ameaçar nada. Qual lance escolher, e por quê? | Sair com xeque, para o adversário não ter tempo / Recuar, para não perder a torre / Tanto faz | Mesmo que a torre seja capturada, o que importa é o lance seguinte. Um lance livre para o adversário basta para ele fechar a casa do mate.
Como achar esse golpe na partida? Imagine o mate sem a sua peça que atrapalha. Se ele funciona, a peça está no lugar errado. Liste todos os lances que ela pode fazer com xeque ou captura. Quase sempre são um ou dois, e um deles resolve.
#8.7
> GRECO|e4 d4|Complete a história da Italiana. As brancas jogaram c3 e d4, as pretas capturaram e responderam com d5 no centro. Depois das trocas, a posição é esta. O peão branco de d4 é isolado: não tem peões amigos nas colunas ao lado. Em troca, as peças brancas têm caminhos livres.
O plano das brancas: fazer o roque, pôr uma torre na coluna “e” e usar a casa e5 para um cavalo. O plano das pretas: fazer o roque, manter uma peça em d5, na frente do peão, e trocar peças. Com menos peças, o peão isolado fica mais difícil de defender.
! = | e1g1,d1b3 | Jogue um lance natural para as brancas. | O roque e a dama em b3 são os mais comuns. Os dois continuam o plano: proteger o rei ou aumentar a pressão em d5 e f7.
? Um adversário respondeu à Italiana com um lance que você nunca viu, avançando um peão da ponta. O que fazer? | Seguir o meu plano: centro, peças e roque / Atacar esse peão na hora / Parar de jogar a abertura | Um peão na ponta não ajuda no centro. Use o lance que ele gastou para avançar d4 mais cedo ou completar o desenvolvimento antes dele.
#8.8
> 5rk1/5ppp/8/8/4N3/8/2Q2PPP/6K1|e4f6|Atração e dupla de dama e cavalo combinam bem. Aqui a dama aponta para h7, com o cavalo no meio da diagonal. Quando o cavalo pula para f6 com xeque, ele abre a diagonal da dama e ataca h7 ao mesmo tempo.
? = | Você dá esse xeque, e o peão de g7 captura o cavalo. Foi um bom sacrifício? | Não: sobra só a dama, e o rei escapa / Sim, é mate / Sim, ganha a dama | Se o rei fosse para h8, a dama daria mate em h7. Mas o adversário escolhe a melhor resposta, e com o peão capturando não há mais nada.
Este exemplo mostra um limite. Com a dama sozinha depois do sacrifício, o rei costuma escapar. Por isso, antes de atrair ou abrir o rei, conte quem sobra para terminar. A dupla precisa das duas peças vivas.
> 7k/5p1p/5Np1/8/7Q/8/5PPP/6K1|h4h7 f6h7 f6g8|Um desenho para guardar: cavalo em f6 e dama na coluna “h”. O cavalo vigia g8 e h7, as duas casas mais importantes ao lado do rei. Nenhuma outra peça faz isso tão bem de um lugar só.
! = | h4h7 | Aproveite o desenho. | O cavalo protege a dama em h7 e fecha g8. O rei não tem mais nada.
#8.9 <
Como atacar uma peça sobrecarregada durante a partida? Primeiro descubra as duas tarefas dela. Depois escolha a que você consegue atacar com ganho de tempo, isto é, com xeque ou ameaça. Ela responde, e a outra tarefa fica abandonada. Muitas vezes bastam dois lances.
Não force a ideia. Se depois de olhar cada peça você não achar nenhuma com trabalho demais, melhore a sua posição e espere. Cada lance seu que cria uma ameaça dá mais uma tarefa às peças dele. Em algum momento uma delas não vai dar conta.
#8.10
> 3r2k1/4rppp/8/8/8/8/R4PPP/4R1K1|e1e7 e7e1 d8d1|Mude um detalhe e veja se a ideia ainda funciona. Agora as pretas têm uma segunda torre, em d8. A de e7 já não está sozinha: a outra guarda a última fileira. Um defensor a mais desfaz a sobrecarga.
? = | Com essa torre extra, o que acontece se você capturar a torre de e7? | A torre de d8 entra em d1 e dá mate / Ganho uma torre de graça / Nada | A sua torre de e1 também tinha uma tarefa: guardar a primeira fileira. Quando for procurar peças sobrecarregadas, olhe as suas também.
A palavra-chave é <b>único</b>. Único defensor da última fileira, único defensor do bispo, única peça que fecha a diagonal. Quando você ouvir essa palavra na sua cabeça durante a análise, pare: costuma haver um golpe por perto.
Para treinar, pegue uma partida sua já terminada e escolha um momento do meio dela. Para cada peça do adversário, escreva o que ela defendia. Em muitas partidas você vai achar uma peça com duas tarefas que ninguém percebeu na hora.
#8.11
Veja a estrutura do mate de Boden, para reconhecê-lo sozinho. O rei está em c8, depois do roque grande. Um bispo seu cobre b8 e c7. O outro vai entrar por a6. Uma torre e um cavalo pretos ocupam d8 e d7 e fecham a fuga. Falta só tirar o peão de b7 da frente.
? Por que o sacrifício em c6 é feito com a dama, e não com uma peça menor? | Porque é ela que dá xeque ali e obriga a captura / Porque ela vale menos / Porque a regra exige | O peão de b7 precisa sair da coluna “b”. Só um xeque que não possa ser ignorado garante isso. O valor da peça deixa de importar quando vem mate.
Sobre o cálculo em dois lances: sempre confira as outras respostas. Aqui, depois da dama em c6, o rei poderia ir para b8? Não, o bispo de f4 vigia. Alguém poderia entrar no meio? Não há casa entre c6 e c8 livre para isso além de c7, que também está vigiada. Resta a captura.
> 2kr3r/p2n1ppp/8/8/5B2/8/PPP1BPPP/2K4R|e2a6 f4b8|Sem os peões de b7 e c6, as duas diagonais ficam abertas. Veja como elas se cruzam perto do rei. Sempre que o adversário fizer o roque grande e mexer no peão da coluna “b” ou “c”, procure estas linhas.
#8.12
> 6k1/5ppp/8/8/8/8/3q1PPP/R5K1|a1a8|Nem toda oferta é golpe. Aqui a dama preta está em d2, e nenhuma peça sua pode capturá-la. Mas a última fileira está vazia. Em vez de olhar para a dama, olhe para o rei.
! = | a1a8 | O que fazer? | A dama preta volta para d8 e bloqueia? Ela pode, e você a captura com mate. A ameaça ao rei valia mais do que tudo.
Entregar e receber de volta é uma troca em duas partes. Você dá uma peça agora e recupera outra, maior, no lance seguinte. Para isso funcionar, o adversário não pode usar o lance do meio para fugir. Por isso a entrega costuma vir com xeque.
Quando a oferta é contra você, siga esta ordem. Primeiro, olhe os xeques que ele terá depois da captura. Segundo, os garfos e ataques descobertos. Terceiro, se a sua peça que captura estava defendendo alguma coisa. Passou nos três? Capture e agradeça.
? Você capturou a dama oferecida, e o adversário deu um xeque que não esperava. O que fazer? | Respirar e calcular como se a partida começasse agora / Jogar rápido / Devolver a dama na hora | Você está com muito material a mais. Se não houver mate, devolver uma parte para escapar do ataque ainda deixa você ganhando.
#8.13
> 6k1/2p2ppp/3n4/8/2b2B2/8/5PPP/2R3K1|c1c4 f4d6|Veja de novo a posição do cavalo que defendia o bispo. Ordem certa: capture o cavalo, depois o bispo. Ordem errada: capture o bispo com a torre, o cavalo captura a torre, e você perdeu a qualidade. Os lances são os mesmos.
? = | Por que a ordem muda o resultado? | Porque no primeiro lance o defensor ainda está lá / Porque a torre é mais lenta / Por sorte | Quem defende precisa sair antes da captura. Quando uma sequência falhar por um defensor, experimente começar por ele.
Um método para problemas misturados. Liste os lances que obrigam uma resposta. Experimente cada um como primeiro. Se dois parecem bons, experimente um depois do outro e, em seguida, na ordem trocada. Escrever os lances em uma folha no começo ajuda muito.
Quando errar, não passe logo para o próximo. Olhe a solução e responda: eu vi o lance e descartei, ou nem vi? Se nem viu, falta treinar o olhar. Se viu e descartou, falta calcular um lance a mais. São problemas diferentes, com treinos diferentes.
#8.14
Recorde o que este nível ensinou sobre defensores. Você pode desviar, atrair, capturar ou sobrecarregar. Em todos os casos, a pergunta é a mesma: qual peça do adversário está segurando a posição? Ache essa peça e trabalhe contra ela, e não contra o alvo.
? 3r2k1/5ppp/8/8/3b4/8/3R1PPP/2R3K1 | Nesta posição que você já viu, qual peça preta tem trabalho demais? | A torre de d8 / O bispo de d4 / O rei | Ela defende o bispo e a última fileira. Você captura o bispo, ela captura de volta, e a outra torre entra em c8.
Machado, aliás, gostava tanto de xadrez que levou o jogo para a sua obra. No romance Iaiá Garcia, por exemplo, há personagens que jogam. Ele via ali o que você está aprendendo agora: paciência, cálculo e atenção às intenções do outro.
#8.15 <
Plano prático. Nos primeiros dez lances, desenvolva as peças como sempre. Depois escolha um lado do tabuleiro e crie uma ameaça. Quando as peças do Bento forem para lá, olhe o outro lado: provavelmente ficou uma coluna aberta ou um peão sem defesa. Troque de alvo.
Essa estratégia tem nome: o <b>princípio das duas fraquezas</b>. Um alvo só quase sempre pode ser defendido. Com dois alvos distantes, as peças de defesa precisam correr de um lado para o outro, e a sua chega primeiro. Ela serve para todas as fases da partida.
#9.1
> r2q1rk1/pp3ppp/2n5/8/8/3B1Q2/PP3PPP/R4RK1|f3h3 f3h5 a1e1|Use a posição anterior para treinar paciência. Em vez de sacrificar, que lance traz mais gente? A dama em h3 ameaça h7. A torre em e1 ocupa a coluna aberta. Um desses lances prepara o ataque sem gastar nada.
Faça a conta do ataque em três colunas. Quantas peças minhas atacam a região do rei? Quantas dele defendem, contando os peões? Em quantos lances chega o reforço de cada lado? Ataque quando a primeira coluna for maior do que a segunda e o seu reforço chegar antes.
! 5rk1/5ppp/8/6N1/8/3B3Q/5PPP/4R1K1 | h3h7 | Agora são três peças apontadas: dama, bispo e cavalo, todos em h7. Jogue. | Mate. Sem nenhum sacrifício: quando há peças suficientes, o ataque muitas vezes ganha sozinho.
Um erro frequente é sacrificar só porque a posição parece igual à de uma partida famosa. Copiar o desenho não basta. Confira a diferença que importa: o cavalo de defesa está em f6? A dama dele consegue voltar? O rei tem uma casa de fuga? Uma resposta diferente muda tudo.
#9.2
> r5k1/5ppp/8/8/8/8/2R2PPP/2R3K1|c2c8 a8c8 c1c8|Pratique dizer a sequência em voz alta com um caso curto. “Torre em c8, xeque. A torre preta captura. Torre captura, mate.” Cada frase é um lance. Se você consegue dizer as frases, a imagem está firme.
Para três lances, a frase fica maior, e a memória falha. O truque é parar depois de cada par de lances e refazer a posição na cabeça: onde está o rei, onde está a peça que acabou de andar, que peças sumiram. Três paradas curtas evitam quase todos os enganos.
! 3r2k1/5ppp/8/8/8/8/1Q3PPP/1R1R2K1 | d1d8 | Nem sempre o mais longo é o melhor. Você procura mate em três. Olhe antes se existe algo mais rápido. | A torre capturou em d8 com mate. A resposta mais curta é sempre a melhor.
Quando você não achar o primeiro lance de um mate em três, comece pelo fim. Imagine onde o rei levaria mate e com qual peça. Depois pergunte o que falta: uma casa fechada, um defensor fora, uma linha aberta. Essa lista sugere os lances anteriores.
#9.3
Compare três tipos de compensação. <b>Rei exposto</b>: dura enquanto houver damas e peças. <b>Peças ativas</b>: dura até o adversário completar o desenvolvimento. <b>Peões passados</b>: cresce com o tempo, e fica mais forte no final. Saber qual você tem diz se é preciso correr ou esperar.
? Você deu um cavalo por três peões, e dois deles são passados e estão juntos. As damas saíram do tabuleiro. Deve atacar depressa? | Não: posso avançar os peões com calma e apoio / Sim, antes que seja tarde / Devo devolver os peões | Essa compensação não desaparece. Três peões valem um cavalo, e dois passados juntos ficam mais perigosos a cada passo. Use o rei e as outras peças para apoiá-los.
> FIGADO|g5f7 e8f7 d1f3|Um exemplo antigo é o <b>ataque do Fígado Frito</b>, na Defesa dos Dois Cavalos. As brancas capturam em f7 com o cavalo. O rei preto captura e precisa ir para o meio, para proteger o cavalo de d5.
! = | g5f7;e8f7 | Faça o sacrifício. | O rei preto saiu de casa no lance 6, e nunca mais vai fazer o roque.
! = | d1f3;f7e6 | Dê xeque e ataque o cavalo de d5 ao mesmo tempo. | Para não perder o cavalo, o rei veio até e6, no meio do tabuleiro.
! = | b1c3 | Traga mais uma peça contra d5. É assim que se alimenta um ataque. | São três peças contra o cavalo cravado de d5. A compensação aqui é o rei exposto, então as brancas precisam jogar com energia. Se pararem, o cavalo faz falta.
#9.4
> 6rk/5Npp/8/8/8/8/6PP/6K1 b|f7h8|O desenho final, sem as outras peças. O rei está em h8, a torre em g8, os peões em g7 e h7. O cavalo em f7 dá xeque, e ninguém pode capturá-lo. Guarde esta imagem: ela vale para qualquer canto do tabuleiro.
O caminho até ela quase sempre é igual. Dama e cavalo perto do rei, na diagonal que termina em g8. Xeque do cavalo em f7. Xeque duplo em h6. Dama em g8, com sacrifício. Cavalo em f7, mate. Se faltar uma dessas peças, a sequência não funciona.
! 6rk/6pp/7N/8/8/8/6PP/6K1 | h6f7 | Dê o mate você, partindo daqui. | Sufocado: as próprias peças fecharam todas as saídas.
Para se defender, olhe a diagonal que leva a g8. Se a dama do adversário estiver nela e um cavalo puder chegar a g5, aja cedo: avance o peão da coluna “h”, tire o rei do canto ou ponha uma peça na diagonal. Depois do primeiro xeque costuma ser tarde.
? Por que o segundo lance do golpe precisa ser um xeque duplo? | Para o rei não ter tempo de capturar nada nem bloquear / Para ganhar um peão / Porque o cavalo cansou | No xeque duplo só o rei pode se mexer. Ele volta para h8, e a dama entra em g8 com tudo no lugar.
#9.5
> 8/8/8/8/3k4/3B4/3BK3/8|d3 d2 e2|O mate com dois bispos tem três fases. Primeiro, ponha os bispos lado a lado no centro e use-os como uma cerca. Segundo, avance o rei e os bispos juntos, tirando espaço. Terceiro, leve o rei preto a um canto e dê os xeques finais.
? = | O rei preto encostou nos seus bispos. O que mantém os dois seguros? | O meu rei, que está perto e os protege / Nada, perdi um / O relógio | Bispos longe do rei podem ser atacados e precisam gastar lances fugindo. Ande com o trio junto.
> 7k/5K2/8/4B3/8/8/8/5B2 b|e5h8|Um cuidado com a ordem. Nas últimas jogadas, o rei preto tem só duas casas. Uma boa técnica é gastar um lance de espera com um bispo, para o rei ir à casa certa, e então dar dois xeques seguidos, um em cada cor.
! 7k/8/6K1/8/2B5/8/8/2B5 | c1b2 | Termine um. O bispo de c4 já vigia g8, e o seu rei cuida de g7 e h7. Dê o xeque com o outro bispo. | Um bispo fecha a fuga na cor clara, e o outro dá o xeque na cor escura. Nenhum dos dois faria isso sozinho.
Você raramente vai precisar deste mate inteiro. O que fica para as outras partidas é a força do par. Com dois bispos e a posição aberta, evite trocar um deles sem motivo. Com um bispo só, metade das casas do tabuleiro deixa de ser sua.
#9.6
Por que o rei não volta para h8 depois do xeque em g5? Porque ali a dama daria mate em h7, protegida pelo cavalo. E se ele sobe para g6? Vira alvo no meio do tabuleiro, com todas as peças brancas em volta. São três respostas, e quem sacrifica precisa conhecer as três.
? Depois do xeque do cavalo em g5, o rei preto sobe para g6. O que as brancas devem fazer? | Trazer a dama com ameaça, sem correr atrás do rei com xeques soltos / Recuar tudo / Trocar as damas | A casa g4 costuma ser boa para a dama, porque ameaça um xeque descoberto do cavalo. Essa sequência é mais difícil, e vale estudá-la antes de usar o golpe.
Lista de condições para o presente de grego. Um bispo que alcança h7. Um cavalo que alcança g5. Uma dama que alcança h5. Nenhum cavalo preto capaz de ir a f6. E a casa g5 sem controle suficiente das pretas. Com as cinco, o golpe costuma ganhar. Com quatro, calcule muito bem.
> r1bq1rk1/pp1nbppp/2n1p3/2ppP3/3P1P2/2NB1N2/PPP3PP/R1BQK2R|e7g5 d3h7 f3g5|Olhe o que muda aqui. O bispo preto está em e7 e vigia g5. Se o cavalo for até lá depois do sacrifício, será capturado. Às vezes ainda funciona, porque o peão de f4 captura de volta e abre a coluna “f”. Mas já é outro cálculo.
#9.7
> 3r2k1/5ppp/8/8/3q4/8/3Q1PPP/3R2K1|d2d4 d8d4|O lance do meio também serve para se defender. Quando o adversário captura uma peça sua, a vontade é capturar de volta. Antes disso, gaste alguns segundos: existe um xeque, ou uma ameaça maior, que melhore a minha captura seguinte?
! = | d2d4;d8d4 | Aqui as damas se encaram. Capture. | A torre preta capturou de volta, e parece tudo igual.
! = | d1d4 | Veja quem estava olhando a mesma coluna. | Você capturou uma torre de graça, porque a casa d4 tinha dois atacantes seus e só um defensor. Contar vale até no meio de uma troca.
Quando o lance do meio falha? Quando o adversário responde com outro igual. Você dá um xeque antes de recapturar, ou seja, antes de capturar de volta, e ele responde ao xeque com um bloqueio que também ataca alguma coisa. Por isso calcule até a posição ficar quieta, sem capturas nem xeques pendentes.
? O adversário capturou o seu cavalo. Você pode recapturar agora ou dar um xeque antes. O xeque permite que ele salve a peça que capturou. O que fazer? | Recapturar logo / Dar o xeque / Tanto faz | O lance do meio só presta se, depois dele, a captura continuar possível. Se o xeque ajuda a peça dele a fugir, você perdeu um cavalo.
#9.8
> r1b1kbnr/pppp1ppp/2n5/8/3NP2q/8/PPP2PPP/RNBQKB1R|h4e4 d4b5 b1c3|Damas que saem cedo também são caçadas. Aqui a dama preta captura em e4 no próximo lance. As brancas não se importam: cada peça que sai vai atacar a dama ou ameaçar c7. Um peão por três lances de vantagem costuma ser um bom negócio.
Caçar uma peça é um plano, não um golpe. Ele tem etapas. Conte as casas de fuga. Veja quais você já controla. Feche as outras uma a uma, com lances úteis. Só no fim ataque. Se no meio do caminho a peça escapar, tudo bem: você desenvolveu e ela perdeu tempo.
! 6k1/5ppp/8/8/8/1P6/b1P2PPP/2K5 | c1b2 | Um caso antigo: o bispo preto capturou em a2, e o peão de b3 fechou a saída. Traga o seu rei. | O bispo ficou sem casas. Ele só pode ir a b1 ou capturar em b3, e nos dois casos será perdido.
Quando for a sua peça, lembre de quatro palavras: entrada fácil, saída difícil. Antes de capturar um peão na ponta com o bispo ou com a dama, imagine o peão vizinho avançando uma casa. Se isso tranca a sua peça, o peão custa caro demais.
#9.10
> r5k1/5ppp/8/8/8/8/1Q3PPP/1R4K1|b2b8 a8b8 b1b8|Faça o exercício completo nesta posição. Xeque: dama em b8. Defesas: fugir? O rei não tem casa. Bloquear? Não há casas vazias entre elas que ajudem. Capturar? Sim, com a torre. Então só existe uma linha, e ela acaba em mate.
Agora imagine que houvesse um peão preto em h6, e não em h7. A casa h7 estaria livre, e o rei fugiria. A mesma sequência falharia no meio. É por isso que se conferem todas as defesas em cada passo, e não só no primeiro.
! = | b2b8;a8b8 | Com os peões em f7, g7 e h7, jogue. | Resposta única, como previsto.
! = | b1b8 | Termine. | Cada passo foi conferido antes. Esse costume faz os problemas de três lances parecerem uma soma de problemas de um lance.
Um bom jeito de treinar é resolver o problema inteiro antes de tocar no tabuleiro. Não mova a primeira peça para “ver o que acontece”. Na partida você não terá essa chance, e o esforço de ver tudo antes é o que faz você melhorar.
#9.11
> ANDER|e1e7 a4d7|Berlim, 1852. Anderssen, de brancas, contra Dufresne. As pretas ameaçam mate em g2. Anderssen está com menos material, mas é a vez dele, e todas as suas peças apontam para o rei preto. Esta partida ficou conhecida como a <b>Sempreviva</b>.
! = | e1e7;c6e7 | Comece capturando o cavalo de e7 com a torre, dando xeque. | O outro cavalo capturou de volta e deixou a casa d7 com menos proteção.
! = | a4d7;e8d7 | Agora a dama. Capture em d7 com xeque. | O rei foi obrigado a capturar a dama e saiu para o meio do tabuleiro.
! = | d3f5;d7e8 | O bispo de d3 está na frente da torre de d1. Dê um xeque duplo com ele. | Contra dois xeques, o rei só pôde andar.
! = | f5d7;e8f8 | Continue com o mesmo bispo, apoiado pela torre. | O rei fugiu para o lado, e não há mais saída.
! = | a3e7 | Dê o mate com o outro bispo. | O peão de f6 protege o bispo de e7. Anderssen deu uma torre, uma dama e mais peças, e terminou com dois bispos, um peão e uma torre contra quase todo o exército preto.
Repare que cada lance foi um xeque. As pretas tinham mate em um, e nunca tiveram tempo de jogá-lo. Quando a sua sequência é toda de xeques, a ameaça do adversário não conta. Basta um lance sem xeque para ela voltar a contar.
#9.12
> CARO|h4h5 g6h7 d3|A Caro-Kann principal, oito lances depois. O bispo preto saiu, recuou para g6 e vai se esconder em h7, porque as brancas avançaram o peão da coluna “h”. As pretas têm uma posição sem fraquezas e vão desenvolver com e6, cavalo em f6 e roque.
? = | Por que as pretas jogaram o peão para h6? | Para o bispo ter a casa h7 como refúgio / Para atacar o rei branco / Para abrir a coluna | Sem h6, o avanço h5 prenderia o bispo em g6. É a mesma lição da caça à peça: garanta a saída antes de precisar dela.
> CAROE|c8f5 c6c5|As brancas também podem avançar o peão para e5, em vez de desenvolver o cavalo. O centro fica fechado. O plano das pretas não muda: tirar o bispo para f5 e depois atacar a base da cadeia branca, o peão de d4, com c5.
! = | c8f5,c6c5 | Jogue o lance mais ligado à ideia da defesa. | Os dois são conhecidos. O bispo sai antes de o peão ir para e6, ou o peão ataca logo o centro. O importante é lembrar por que se joga.
A Caro-Kann combina com quem gosta de posições firmes. O começo é tranquilo, e o lado preto costuma ter um bom final, porque os peões ficam saudáveis. Em troca, as brancas têm mais espaço. Se você prefere posições abertas, a Escandinava pode agradar mais.
#9.13
> r2q1rk1/pp3ppp/2n5/8/8/3B1Q2/PP3PPP/R4RK1|d3h7 f3h3|Use o teste nesta posição conhecida. Ideia: bispo captura em h7. O rei captura. Depois dama em h3, xeque. O rei volta para g8. E agora? Não há outra peça para entrar. O teste mostrou que a ideia falha. Você economizou um bispo.
? Você procurou e achou uma defesa boa do adversário contra o seu sacrifício. Qual é o próximo passo? | Ver se um lance de preparação elimina essa defesa / Jogar assim mesmo / Nunca mais pensar nisso | A falha de hoje pode funcionar amanhã. Descubra que peça falta ou que defensor atrapalha, resolva isso e volte à ideia.
Quando os temas aparecem misturados, pode acontecer de não haver sacrifício nenhum. Às vezes a solução é uma captura simples ou uma defesa. Não procure brilho onde não há. Comece pelo lance mais simples e só aumente a complicação se ele falhar.
#9.14
Lasker mostrou que o xadrez é uma luta entre duas pessoas, e não uma prova com resposta única. Contra quem gosta de atacar, ele trocava as damas. Contra quem gosta de calma, complicava. O melhor lance, para ele, era o que dava mais trabalho àquele adversário.
? O seu adversário joga muito bem quando ataca e mal quando precisa defender. O que tentar? | Tomar a iniciativa e fazê-lo se defender / Deixá-lo atacar / Jogar rápido | Você não precisa jogar lances ruins para isso. Entre dois lances bons, escolha o que leva a partida para o lado de que ele menos gosta.
Este nível falou de sacrifícios. Recorde as perguntas principais: o que recebo, quem participa do ataque, qual é a melhor defesa dele. Se você guardar só essas três, já vai sacrificar melhor do que a maioria dos jogadores de clube.
#9.9 <
Antes do ataque, prepare o terreno. Veja se o centro está firme, para ele não responder por ali. Ponha o seu rei a salvo. Então traga as peças uma a uma: cavalo para o lado do rei dele, bispo na diagonal, torre na coluna aberta, e a dama por último.
Se o ataque não aparecer, não faz mal. Peças bem colocadas servem para tudo. Muitas partidas se ganham porque, na preparação do ataque, o adversário enfraquece alguma coisa do outro lado.
#9.15 <
O que fazer quando a Lia contra-atacar? Primeiro, pare e veja se a ameaça dela é de verdade. Se for, responda com o lance que defende e ao mesmo tempo desenvolve ou ameaça. Se o seu ataque estiver um lance à frente, continue. Conte sempre quem dá mate primeiro.
Troque as peças de defesa dela, principalmente o cavalo em f6 e o bispo perto do rei. Cada defensor que sai deixa o seu ataque mais forte. E não troque os seus melhores atacantes por peças que não defendiam nada.
#10.1
> 6k1/5ppp/8/8/8/8/8/6K1|f7 g7 h7|Este é o abrigo mais forte: três peões sem mexer. Cada avanço deixa buracos que peão nenhum volta a proteger. Com h6, a casa g6 enfraquece. Com g6, são f6 e h6 que ficam abertas para dama, bispo e cavalo.
> 6k1/5p1p/6p1/8/8/8/8/6K1|f6 h6 g7|Veja o abrigo com o peão em g6. As casas marcadas ficaram escuras e sem peão. Se as pretas ainda tiverem o bispo em g7, ele as protege. Se esse bispo for trocado, uma dama branca em h6 e um cavalo ou bispo em f6 decidem a partida.
? 6k1/5p1p/6p1/8/8/8/8/6K1 | As pretas jogaram g6 e puseram o bispo em g7. Qual troca ajuda mais o seu ataque? | Trocar o meu bispo das casas escuras pelo de g7 / Trocar as damas / Trocar um par de torres | Sem esse bispo, as casas f6, g7 e h6 ficam sem dono. O plano comum é dama em d2, bispo em h6 e troca.
! 5rk1/5pbp/6p1/8/8/4B2Q/5PPP/4R1K1 | e3h6 | Comece esse plano: ofereça a troca dos bispos. | A sua dama apoia o bispo em h6. Se as pretas trocarem, a dama chega a h6, bem ao lado do rei.
Antes de atacar um roque, descreva o que vê: quais peões se mexeram, que peças defendem e que casas ficaram fracas. Essa descrição de dez segundos já diz qual peça sua deve ir na frente e qual defensor vale a pena trocar.
#10.2
> 6k1/5p2/8/8/8/8/5PPP/3Q2K1|d1g4 d1d5|Um rei exposto oferece dois tipos de ganho. O mate, quando você tem peças suficientes. E os garfos de dama, porque quase todo xeque também ataca alguma coisa. Mesmo sem mate, você recolhe material.
! 6k1/5p2/8/8/r6b/8/5PPP/3Q2K1 | d1a4 | O rei preto perdeu o abrigo, e há duas peças soltas na fileira 4. Ganhe a mais valiosa. | A torre vale mais do que o bispo. Um rei exposto obriga o adversário a cuidar dele e a esquecer as peças.
Como escolher o xeque certo? Classifique cada um. Ele empurra o rei para longe dos defensores? Bom. Ele leva o rei para junto das peças que o protegem? Ruim. Ele troca a dama? Quase sempre ruim. Ele traz uma peça nova com ganho de tempo? Ótimo.
O melhor lance em um ataque muitas vezes não é xeque nenhum: é tirar a casa para onde o rei quer fugir. Isso se chama <b>cortar a fuga</b>. Uma torre em uma coluna aberta, do lado para onde ele correria, vale mais do que três xeques apressados.
? O rei preto está em g8, exposto, e quer fugir para o lado da dama pela casa f8 e depois e7. Você tem uma torre livre. Onde colocá-la? | Na coluna “e”, para fechar a passagem / Na coluna “a” / Atrás do meu rei | Com a coluna “e” fechada, o rei fica preso em três colunas. Aí, sim, os xeques funcionam.
#10.3
Antes de lançar os peões, conte a corrida. Quantos lances eu preciso para abrir uma coluna na frente do rei dele? Quantos ele precisa para abrir uma na frente do meu? Um lance de vantagem basta. Por isso, em roques opostos, quem perde tempo perde a partida.
> r4rk1/pp1bppbp/2np1np1/q7/3NP2P/2N1BP2/PPPQ2P1/2KR1B1R|h4h5 g6h5|O peão avança para forçar uma troca. Quando ele chegar a h5, as pretas precisam decidir. Se capturarem, a coluna “h” abre para a sua torre. Se não capturarem, você captura em g6, e a coluna abre do mesmo jeito.
! = | h4h5,g2g4 | Continue o ataque com um peão. | Talvez custe um peão, e não faz mal. Em roques opostos, linhas abertas valem mais do que peões.
Depois de abrir a coluna, as peças entram nesta ordem: torre em h1, dama em h6 ou h2 e troca do defensor principal, que costuma ser o bispo de g7 ou o cavalo de f6. Com o defensor fora e a coluna aberta, o mate em h7 ou h8 aparece.
? Os dois reis fizeram o roque para o <b>mesmo</b> lado. Vale avançar os peões da frente do seu rei para atacar? | Em geral não: eles são o abrigo do meu rei / Sim, sempre / Sim, todos de uma vez | Com roques do mesmo lado, ataque com peças. Só avance peões ali com o centro fechado e depois de conferir que o seu rei não fica exposto.
#10.4
> 6k1/5p1p/5QpB/8/8/8/5PPP/6K1 b|f6g7 h6g7|Outra rede famosa: dama em f6 e bispo em h6. O rei preto não está em xeque, mas não tem nenhuma casa, e a dama ameaça mate em g7. Se as pretas não tiverem um lance que impeça isso, a partida acabou.
! 6k1/5p1p/6pB/8/8/2Q5/5PPP/6K1 | c3g7,c3c8 | O bispo está em h6, e a dama tem a diagonal aberta. Dê o mate. | O bispo protege a dama em g7. Em c8 também seria mate, porque o bispo fecha as casas de saída.
Para tecer uma rede, siga três passos. Marque todas as casas do rei. Risque as que já estão fechadas. Escolha um lance que feche a última, mesmo sem xeque. Depois confira se o adversário tem um xeque ou uma captura que desmanche tudo.
? O rei do adversário está sem nenhuma casa, e você ameaça mate no próximo lance. É a vez dele. O que você precisa ter conferido? | Os xeques que ele pode dar em mim e como ele pode defender a casa do mate / Nada, já ganhei / O meu relógio | Uma rede só vale se resistir à melhor resposta. Muitas partidas ganhas se perdem porque o outro lado tinha um mate antes.
Repare como os peões ajudam. Um peão seu em f6 ou h6 perto do rei adversário é como um prego na porta: fecha duas casas e não sai mais dali. Antes de atacar com peças, veja se dá para avançar um peão até lá.
#10.5
> r1bq1rk1/pppn1pp1/3p3p/8/8/3BR3/PPP2PPP/3Q2K1|e3g3 e3h3|Depois do primeiro lance, a torre está em e3 e tem duas opções: g3, contra o peão de g7, ou h3, contra o de h6. Escolha conforme o resto das peças. Com um bispo na diagonal longa, g3. Com a dama pronta para h5, h3.
! r1bq1rk1/pppn1pp1/3p3p/8/3N4/3BR3/PPP2PPP/R2Q2K1 | e3g3,e3h3 | Leve a torre para perto do rei preto. | Agora são três peças voltadas para o rei: torre, bispo e dama. As três vieram de longe, em poucos lances.
Por que a torre é tão útil ali? Porque o abrigo do rei foi feito contra peças que vêm pela frente, nas colunas fechadas. Uma torre na terceira fileira passa por cima dos seus próprios peões e ataca sem precisar abrir nada.
? A sua torre está em g3, atacando g7, e a dama pode ir a g4. O que acontece com g7? | Passa a ter dois atacantes em fila / Fica protegido / Vira uma casa livre para o rei | É uma bateria. Somada ao bispo, que pode capturar em h6, a pressão costuma obrigar as pretas a enfraquecer ainda mais o abrigo.
Cuidado com a volta. Uma torre em g3 ou h3 pode ser atacada por um bispo ou um cavalo e ficar sem casas. Antes de subir, veja por onde ela retorna. E confira a sua primeira fileira: com a torre fora, o seu rei precisa de uma saída.
#10.6
> 5rk1/5ppp/8/8/8/3B4/2Q5/6K1|c2h7 d3h7|Veja um caso em que a própria peça atrapalha. A dama quer chegar a h7, protegida pelo bispo. Mas o bispo está na frente dela. Se ele capturar em h7 primeiro, dá só um xeque. A ordem está trocada.
O jeito calmo é inverter: o bispo recua uma casa, para c2 ou b1, e a dama passa para a frente. Isso gasta um ou dois lances, e o adversário usa esse tempo para defender com g6 ou cavalo em f6. O jeito rápido é procurar um xeque que tire o bispo da linha.
? Você precisa de um lance para arrumar a sua bateria, e o adversário tem uma defesa simples. O que fazer? | Procurar antes um lance que atrapalhe a defesa dele / Arrumar e torcer / Desistir de atacar | Tempo é o material do ataque. Um lance que ameaça outra coisa obriga o adversário a gastar o dele, e a sua bateria fica pronta.
! 6k1/6pp/8/8/2N5/1B6/1Q4PP/6K1 | c4e5,c4d6,c4a5,c4e3,c4d2,c4b6,c4a3 | O seu cavalo de c4 está na diagonal do bispo de b3. Tire-o dali e veja quem leva xeque. | O bispo passou a dar xeque em g8. O cavalo ganhou um lance de graça e pode ir aonde for mais útil: foi uma desocupação e um ataque descoberto ao mesmo tempo.
#10.7
> 8/8/3k4/8/R7/4K3/8/8|a4 h4 e3e4|O rei preto subiu, e os reis não estão de frente. A torre fecha a fileira 4, e o seu rei precisa passar por ela. Avance o rei para a fileira 4: a torre continua segurando o resto.
Para gastar poucos lances, não repita xeques. A cada vez, faça uma destas três coisas. Os reis estão de frente e é a minha vez: dou o xeque. Não estão de frente: aproximo o rei, um passo de cavalo ao lado do dele. Estou a um passo, mas a vez está errada: espero com a torre.
> 4k3/8/3K4/8/8/8/8/5R2|d6 f1|O rei preto em e8 e o seu em d6 estão a um passo de cavalo. A torre em f1 fecha a coluna “f”. O rei preto só pode ir para d8, e lá ficará de frente para o seu.
! = | f1f2,f1f3,f1f4,f1f5,f1f6;e8d8 | Faça um lance de espera com a torre, sem sair da coluna “f”. | O rei preto foi obrigado a ficar de frente.
Agora a torre dá xeque em f8, na última fileira, e é mate. Esse é o segredo da precisão: um único lance de espera na hora certa vale mais do que cinco xeques. Conte os seus lances no exercício e tente melhorar a marca a cada vez.
#10.8
> 3rkr2/3p1p2/8/8/4N3/8/8/4R1K1|e4f6 e4d6|No xeque duplo, o rei precisa andar mesmo que todas as casas em volta estejam ruins. Aqui as próprias peças pretas ocupam d8, f8, d7 e f7. Sobra e7, e ela fica na coluna da torre.
! = | e4f6,e4d6 | Dê o xeque duplo com o cavalo. | Mate. Nem bloqueio nem captura resolvem dois xeques, e todas as saídas estavam ocupadas ou atacadas.
Onde procurar xeques duplos? Em colunas com a sua torre e o rei dele, e uma peça sua no meio. Em diagonais com o seu bispo e o rei dele, e um cavalo no meio. Quando vir esse trio, liste os pulos da peça do meio e marque os que também dão xeque.
? Um xeque duplo pode ser respondido com a captura de uma das peças? | Só pelo rei, e se ela não estiver protegida / Sim, por qualquer peça / Nunca | Se o rei captura uma das peças que dão xeque e sai da linha da outra, está salvo. Por isso confira se a peça que pulou está ao alcance do rei.
Na defesa, desfaça o trio cedo. Tire o rei da coluna, troque a peça do meio ou bloqueie a linha com um peão. Se você esperar até o xeque duplo acontecer, a única resposta será andar com o rei, e o adversário já terá escolhido para onde.
#10.10
Volte ao começo dessa partida e veja a preparação. O bispo em d3 apontava para h7. Os dois cavalos estavam no centro. A dama foi para h5. Nenhum desses lances era xeque. O sacrifício só apareceu depois que todas as peças estavam prontas.
? O que permitiu entregar a dama sem medo? | Cada lance seguinte era xeque, com uma ou duas respostas / O adversário era fraco / A dama não valia nada ali | Ataques longos podem ser calculados quando as respostas são forçadas. Se houvesse um lance livre para as pretas no meio, a conta mudaria toda.
Depois do primeiro passo para a frente, o rei não consegue voltar. As peças que ficaram atrás dele, e que deviam protegê-lo, viram uma parede. Isso acontece em quase toda caçada: cada xeque tira uma casa de trás e empurra o rei para o seu campo.
> 8/8/8/5k2/8/8/PPP2PPP/R3K2R|f5 g2g4 e1g1|Quando o rei do adversário entra no seu campo, as suas peças que pareciam paradas começam a trabalhar. Peões dão xeque, torres entram com o roque, e até o rei ajuda. Antes de trazer reforço de longe, veja quem já está perto.
! = | g2g4 | Dê o xeque mais simples. | Um peão que não tinha andado entrou na caçada. Logo a torre de h1 e até o roque participam.
#10.11
Aprofunde as três contas. Na primeira, só vale a peça que chega em um ou dois lances. Uma torre em a1 atrás de um peão não conta. Na segunda, inclua os peões da frente do rei: eles são defensores. Na terceira, conte o caminho das peças dele até o rei, casa por casa.
> r1b2rk1/ppq2ppp/2n1p3/8/8/2PB1N2/PP3PPP/R2Q1RK1|d3h7 f3g5 d1h5|Exercite nesta posição. Seus atacantes: o bispo em d3, o cavalo que chega a g5 em um lance e a dama que chega a h5. Três. Defensores perto: a torre de f8 e os peões. A dama preta em c7 olha para h2 e pode voltar.
? = | O sacrifício em h7 merece ser calculado aqui? | Sim: há três atacantes e nenhum cavalo em f6 / Não, falta a torre / Não, a dama preta impede tudo | Contar não diz que o golpe ganha. Diz que vale a pena gastar tempo nele. O cálculo de cada resposta vem depois.
Se a conta der contra você, ela também diz o que fazer. Faltou atacante? Traga um. Sobrou defensor? Troque-o. O reforço dele chega antes? Feche o caminho. Um ataque que não funciona hoje é uma lista de tarefas.
Guarde os resultados. Depois de cada partida com ataque, volte à posição em que você decidiu atacar e refaça as contas com calma. Em pouco tempo, você vai sentir antes de contar se o ataque tem peças suficientes.
#10.12
> 5rk1/5pp1/5n1p/8/8/3B4/2Q3PP/6K1|d3h7 f6h7|Esta é a versão mais comum da partida real. O bispo está na frente, e o cavalo de f6 protege h7. Faltam duas coisas: trocar a ordem da bateria e tirar o cavalo dali. Cada uma custa tempo.
Para tirar um cavalo de f6, há três recursos. Trocar um bispo por ele, vindo de g5. Atacar com um peão em e5. Ou atacar com outro cavalo, em d5, e4 ou g4. Quando o cavalo sai, a casa h7 fica sem defesa, e a bateria trabalha.
! 5rk1/5pp1/5n1p/8/4N3/8/2Q3PP/1B4K1 | e4f6;g7f6 | A dama já está na frente do bispo. O cavalo de e4 tapa a diagonal, e o cavalo preto protege h7. Um lance resolve os dois problemas, com xeque. | O peão capturou o seu cavalo. O defensor sumiu, e a diagonal abriu.
! = | c2h7 | Aproveite. | Mate: o bispo protege a dama em h7, e o rei não tem casa. Você trocou uma peça para tirar um defensor e abrir uma linha no mesmo lance.
Ao se defender de uma bateria dessas, o lance mais útil costuma ser g6, que fecha a diagonal. Ele enfraquece f6 e h6, então confira se o adversário tem peças para aproveitar. Outra defesa é manter o cavalo em f6 bem protegido.
#10.13
> 6k1/5ppp/8/8/8/5n2/1q3PPP/3QR2K|e1e8 f3h2|Nesta posição, as pretas têm a dama perto do seu rei e um cavalo em f3. Dá vontade de capturar o cavalo. Mas siga a ordem: primeiro os seus xeques, depois os perigos contra o seu rei.
! = | e1e8,d1d8 | O que a busca por xeques mostra? | Mate do corredor. Você estava sob ataque e ganhou em um lance, porque olhou primeiro o que forçava.
Quando os dois lados ameaçam mate, vale uma lei simples: ganha quem tem o lance e xeques suficientes. Se você tem uma sequência só de xeques que acaba em mate, a ameaça dele não importa. Se a sua sequência tem um lance calmo, importa muito.
? Você não tem mate. O adversário ameaça mate em um, e você pode capturar uma torre dele sem dar xeque. O que fazer? | Defender-se do mate primeiro / Capturar a torre / Dar um xeque qualquer | Cinco pontos não servem para nada depois do mate. O ideal é achar um lance que defenda e ataque, mas a defesa vem antes.
Divida a mistura em duas perguntas fixas. Que lance dele me preocupa? Que lance meu o preocupa? Responder às duas, sempre nessa ordem, evita tanto a derrota boba quanto a chance perdida.
#10.14
Menchik ganhava com jogo sólido: desenvolvia, controlava o centro e esperava o adversário se precipitar. Muitos mestres atacavam cedo demais, porque achavam que seria fácil. O ataque deles falhava pelos motivos que você estudou neste nível: poucas peças e centro aberto.
? O adversário ataca você com duas peças, e o centro está aberto. Qual é a melhor reação? | Responder no centro, com calma / Avançar os peões do meu roque / Entregar uma peça | Um ataque pelo lado costuma ser respondido com ação no centro. As suas peças passam por ali e chegam ao rei dele, que ficou sem ajuda.
Recorde o nível. Conte atacantes e defensores. Veja quais peões do abrigo se mexeram. Traga a torre pela terceira fileira. Corte a fuga antes dos xeques. Arrume a bateria com a dama na frente. Cada uma dessas ideias vale meio ataque; juntas, elas decidem partidas.
> r4rk1/ppp2ppp/3b1q2/8/8/3B1Q2/PPP2PPP/R4RK1|d3h7 d6h2|Uma última comparação. A posição é igual dos dois lados, e cada bispo olha para o rei do outro. Quem tem a vez cria a primeira ameaça. Um lance de tempo, em posições de ataque, pode valer mais do que um peão.
#10.9 <
Há três tipos de centro. <b>Fechado</b>, com peões travados: ataque pelos lados sem medo. <b>Aberto</b>, sem peões: desenvolva depressa e cuide do rei. <b>Tenso</b>, com peões que podem se capturar: espere o melhor momento de trocar, e não tenha pressa de resolver.
Nesta partida, diga em voz alta qual é o tipo de centro no lance 10 e de novo no lance 20. Ele muda com cada troca de peões. Quando mudar, reveja o seu plano. Muitos planos bons viram ruins porque o centro abriu e ninguém percebeu.
#10.15 <
Contra o Otto, pense em duas etapas. Na primeira, ataque com todas as peças e obrigue-o a fazer concessões: um peão, um abrigo enfraquecido, uma torre por um bispo. Na segunda, avalie. Se o mate não está claro, transforme a vantagem em final.
Isso se chama <b>converter</b>. Troque as damas quando estiver com peões a mais. Traga o rei. Ponha as torres atrás dos peões passados. Você estudou tudo isso no nível 7. Atacar bem e terminar bem são habilidades diferentes, e este chefe testa as duas.
#11.1
> 7k/5K1p/8/8/8/8/8/6R1 b|h7h6 h7h5 f7|Veja por que o lance do rei ganha. As pretas só podem mover o peão: uma ou duas casas. Depois disso, a torre dá xeque na coluna “h” ou entra em g8, e o rei está preso. O lance calmo não ameaçava nada à vista, mas não havia defesa.
Lances silenciosos têm três famílias. Os que <b>fecham uma casa</b> de fuga. Os que <b>trazem mais uma peça</b> para o ataque. E os que <b>tiram do adversário</b> o único lance bom. Nas três, a força vem do que acontece depois, não do lance em si.
? Você encontrou um lance calmo que ameaça mate. Qual conta é preciso fazer antes de jogá-lo? | Todos os xeques, capturas e defesas do adversário / Só o meu mate / Nenhuma | Sem xeque, o adversário tem um lance livre. Ele pode usar esse lance para atacar você. O lance calmo funciona quando nenhuma dessas respostas resolve.
! r5k1/5p1p/5QpB/8/8/8/1q3PPP/6K1 | f6b2 | Aqui você ameaça mate em g7, mas a dama preta está de olho na sua. Veja a diagonal entre as duas damas e escolha o melhor. | A dama preta estava sem defesa. Um lance calmo seria um erro: ela capturaria a sua. Xeques, capturas e ameaças, sempre nessa ordem.
Para treinar o olhar, resolva problemas de mate em dois cujo primeiro lance não é xeque. Eles parecem impossíveis no começo. Depois de alguns, você passa a perguntar sozinho: o que está faltando? E a resposta costuma ser uma casa só.
#11.2
Há quatro jeitos de salvar uma partida perdida. <b>Afogamento</b>, quando o seu rei não tem lances. <b>Xeque perpétuo</b>, quando você pode dar xeque sem parar. <b>Repetição</b>, quando a mesma posição aparece três vezes. E <b>fortaleza</b>, quando o adversário tem mais, mas não consegue entrar.
> 6k1/6p1/8/7Q/8/8/rq3PPP/6K1|h5e8|O perpétuo é o mais comum. Aqui as brancas têm uma torre a menos. A dama dá xeque em e8, o rei vai para h7. A dama dá xeque em h5, o rei volta para g8. E tudo se repete. Nenhuma peça preta consegue entrar no meio.
> 5k2/5P2/5K2/8/8/8/8/8 b|f8|Um exemplo de afogamento em final de peão. As pretas têm a vez, não estão em xeque e não têm nenhum lance. Empate. Quem defende deve conhecer esse desenho, e quem ataca deve evitá-lo mantendo o rei na posição certa.
? Você está perdendo e vê um xeque perpétuo. Também vê um lance que complica tudo, mas pode perder. O que escolher? | O empate garantido, se a posição está perdida / Sempre a complicação / Abandonar | Meio ponto em uma partida perdida é uma vitória pequena. Só recuse o empate se você calculou e está realmente melhor.
Do outro lado, quem está ganhando deve desconfiar. Cada vez que o rei adversário ficar sem casas, pergunte: o meu lance é xeque? Se não for, sobra algum lance para ele? Muitos pontos se perdem no último minuto por falta dessa pergunta.
#11.3
> r1bq1rk1/pp2bppp/2n1pn2/3p4/3P4/2NBPN2/PP3PPP/R1BQ1RK1|e6e5 h2h3 a2a3|Pratique nesta posição. O que as pretas querem? Talvez cravar o cavalo de f3 com o bispo em g4, avançar e5 ou pular com o cavalo para b4, atacando o bispo de d3. Cada ideia dele pede uma resposta pequena da sua parte.
! = | a2a3,h2h3,d3b1,f1e1,f3e5,d1e2,c1d2,b2b3,d1c2 | Escolha um lance útil que também dificulte um desses planos. | Os lances nas casas a3 e h3 são os mais diretos: um impede o cavalo em b4, e o outro impede a cravada em g4. Outros lances melhoram a posição sem perder nada.
Não exagere. Se você gastar todos os lances impedindo planos, nunca fará o seu. A boa prevenção custa um lance e estraga a melhor ideia do adversário. Se custa três e estraga uma ideia fraca, jogue o seu plano.
? O plano do adversário é lento: precisa de cinco lances e não machuca muito. O que fazer? | Seguir o meu plano, que é mais rápido / Gastar três lances para impedi-lo / Propor empate | Compare velocidades. Impeça o que é rápido e perigoso. Ignore, de olho aberto, o que é lento.
Um hábito de Petrosian que você pode copiar: a cada lance do adversário, complete a frase “ele jogou isso porque quer...”. Se não souber completar, gaste mais tempo. Os lances que não entendemos são os que mais nos surpreendem.
#11.4
> 3r2k1/5ppp/8/8/3n4/8/3R1PPP/3Q2K1|d2d4 d8d4 d1d4|Compare com a mesma posição, mas com a torre na frente e a dama atrás. Agora a torre captura o cavalo, a torre preta captura de volta, e a dama captura por último. Você deu uma torre e recebeu um cavalo e uma torre.
! = | d2d4;d8d4 | Com a ordem certa, capture. | A torre preta capturou a sua.
! = | d1d4 | Complete. | Mesmas peças, mesmas casas, resultado oposto. Ao montar uma bateria para capturar algo, ponha a peça de menor valor na frente.
E a recaptura? Quando o adversário captura uma peça sua, você costuma ter mais de um jeito de capturar de volta. Com um peão, você muda o desenho dos seus peões. Com uma peça, ela muda de lugar. Escolha olhando o depois, não só a casa da captura.
? O adversário capturou o seu cavalo em f3. Você pode recapturar com a dama ou com o peão de g2. O seu rei está em g1. O que pesa na escolha? | A captura com o peão abre a coluna do meu rei / Nada, são iguais / A dama é mais bonita em f3 | Em geral a dama é melhor, porque mantém o abrigo inteiro. O peão às vezes serve, quando você quer a coluna “g” para as suas torres e o rei dele está daquele lado.
Lembre também que recapturar não é obrigatório. Antes, procure um xeque, uma captura maior ou uma ameaça de mate. Se a peça que capturou não vai fugir, você pode ganhar outra coisa primeiro.
#11.5
> r4rk1/2p2ppp/8/8/8/3B4/4QPPP/6K1|h7 a8|Procure aqui uma dupla ameaça. O seu bispo de d3 aponta para h7, e a torre preta de a8 não tem defesa naquela diagonal longa. Existe uma casa que olha para os dois lugares ao mesmo tempo.
! = | e2e4 | Ache essa casa com a dama. | De e4, a dama ameaça mate em h7 e ataca a torre de a8. As pretas fecham a diagonal do mate com g6, e você captura a torre.
Uma ameaça dupla tem dois alvos de natureza diferente: um rei e uma peça, um mate e um garfo, uma peça e uma casa. Quanto mais distantes eles estiverem, mais difícil é achar um lance que resolva os dois. Por isso a dama, que alcança os dois lados, é a campeã.
? O seu lance silencioso ameaça mate e também a dama preta. O adversário responde com um xeque que protege a casa do mate. O que aconteceu? | Ele resolveu uma ameaça com ganho de tempo, e preciso recalcular / Ganhei do mesmo jeito / A partida acabou | Um xeque é o melhor remédio contra ameaças duplas. Antes de jogar, liste os xeques do adversário um por um. São poucos, e qualquer um deles pode estragar a ideia.
Para construir uma ameaça dupla, comece pelos alvos. Escreva mentalmente a lista: o que está solto, onde o rei é fraco, que casa quase dá mate. Depois procure uma casa que toque em dois itens da lista. É o método do garfo, só que com ideias no lugar de peças.
#11.6
> 4k3/7R/r3P3/3K4/8/8/8/8 b|a6a1 a1d1|A segunda parte da defesa. O peão avançou para e6, e com isso o rei branco perdeu o abrigo da fileira 6. Agora a torre preta deve ir para trás e dar xeques de longe. O rei branco não tem onde se esconder.
! = | a6a1,a6a2,a6a3 | Você joga de pretas. Leve a torre para o outro lado do tabuleiro. | O rei branco vai receber um xeque atrás do outro. Se ele se aproximar da torre para pará-los, abandona o peão.
Por que esperar o peão avançar antes de sair da fileira 6? Porque, enquanto ele está em e5, o rei branco ainda pode se esconder na frente dele, em e6. Depois que o peão ocupa e6, esse esconderijo desaparece. A defesa depende dessa ordem.
? Você defende este final e o peão ainda não avançou para a fileira 6. O que a sua torre faz? | Anda de um lado para o outro na fileira 6, esperando / Vai logo dar xeques por trás / Captura o rei | Paciência. Mantenha a barreira e passe a vez com a torre. Quando o peão avançar, mude para o plano dos xeques.
A distância importa nos xeques de torre. De longe, o rei leva vários lances para chegar até ela. De perto, ele a ataca depressa. Três fileiras ou colunas de distância costumam ser o mínimo. Guarde a regra: torre que dá xeque gosta de espaço.
#11.7
> 8/8/3k4/8/3BB3/3K4/8/8|d4 e4 d3|Veja o trio avançado uma fileira. Os bispos fecham as diagonais, e o rei protege os dois. O rei preto só pode recuar. Repita: rei avança, bispo avança, outro bispo avança. Sempre mantendo os três juntos.
? = | O rei preto se afastou e não ataca mais nada. O que fazer? | Avançar o meu rei, mantendo os bispos lado a lado / Dar xeques com um bispo só / Separar os bispos | Xeques soltos abrem buracos na cerca. O rei é a peça que falta para ganhar espaço, e ele só avança quando você o move.
> 7k/8/5K2/8/8/8/2B5/2B5|c1b2 c2 f6|A fase final no canto. O rei preto está em h8, e o seu em f6 vigia g7. Um bispo cuidará de g8 ou h7, e o outro dará os xeques. Calcule um passo de cada vez e confira se o rei preto ainda tem lance, para não afogá-lo.
? 7k/8/5K2/8/8/1B6/8/2B5 | O bispo de b3 já vigia g8. Se o seu rei for para g6 agora, o que acontece? | Afogamento: o rei preto fica sem nenhum lance / Xeque-mate / Nada de especial | As casas g7, g8 e h7 ficam fechadas, e não há xeque. Empate. Primeiro traga o outro bispo ou deixe uma casa livre, e só depois aproxime o rei.
Treine este final contra o computador até conseguir em menos de 30 lances. Não porque ele apareça muito, mas porque ensina a medir espaço. Depois dele, você vai enxergar melhor as diagonais em qualquer posição.
#11.8
> 6k1/5ppp/8/8/8/8/1r3PPP/3R2K1|b2b1 d1d8|Posições de um lance só são comuns na defesa. O adversário ameaça algo sério, e quase tudo perde. Em vez de procurar o lance bom, faça a lista dos que não perdem. Ela costuma ter um ou dois itens.
! = | d1d8 | Aqui a vez é sua. A torre preta entrou no seu campo. Existe uma resposta definitiva? | A última fileira estava sem defesa. Às vezes o único lance é também o melhor de todos.
Diante de uma ameaça, percorra este caminho. Posso capturar quem ameaça? Posso ignorar e dar mate antes? Posso bloquear? Posso fugir para um lugar melhor? Posso responder com uma ameaça maior? Cinco perguntas, poucos segundos cada.
? Você eliminou todos os lances, menos um. Ele parece feio: recua uma peça boa para a primeira fileira. Deve jogá-lo? | Sim, se os outros perdem / Não, lance feio é errado / Só se o adversário deixar | O tabuleiro não dá nota de beleza. Um lance que mantém a partida viva é bom. Os grandes defensores jogavam lances feios sem nenhuma vergonha.
Na partida, gaste seu tempo nesses momentos. Se há um lance só, achá-lo vale a partida inteira. Se há dez lances parecidos, escolha um depressa. Saber a diferença é metade de administrar bem o relógio.
#11.10
> 8/8/8/3pK3/2kP4/8/8/8|d4 d5 e5 c4|Este desenho se chama <b>trincheira</b>, e quem tem a vez perde. Se você está chegando a uma posição assim, conte antes quem vai jogar quando ela aparecer. Muitas vezes dá para chegar por outro caminho e mudar a vez.
> 8/8/8/2k5/2P5/2K5/P7/8|a2a3 a2a4|Aqui os reis estão travados por causa do peão de c4. Mas você tem um peão em a2, longe da briga. Ele pode andar uma ou duas casas. São lances de reserva, e com eles você escolhe de quem será a vez.
! = | a2a3,a2a4 | Use a reserva. | O rei preto precisa sair, e o seu avança. Um peão que não fazia nada decidiu o final.
? Você tem um peão em a2 e precisa que o adversário jogue em uma posição de zugzwang. Por que é bom o peão ainda estar na casa inicial? | Porque posso escolher entre uma e duas casas, e acertar a vez / Porque ele vale mais / Porque não pode ser capturado | A escolha entre um passo e dois muda a conta de par ou ímpar dos lances. Por isso bons finalistas não avançam esses peões à toa.
Fora dos finais de peões, o zugzwang é raro, mas existe. Com muitas peças, sempre há um lance neutro. Com poucas, cada lance pesa. Quando entrar em um final, mude a pergunta: além de “o que eu jogo?”, pergunte “o que ele vai ser obrigado a jogar?”.
#11.11
> r5k1/p4p1p/6p1/8/8/2B5/3Q1PPP/6K1|d2h6 h6g7|Monte um mate com lance calmo. O bispo já cobre a diagonal escura até h8. A dama vai para h6, sem xeque. A ameaça é mate em g7. As pretas precisam impedir isso, e não têm peça para vigiar g7.
! = | d2h6,d2d4 | Jogue o lance calmo. | Não é xeque nem captura, e não há defesa boa: o peão em f6 só atrasa. É assim que um lance silencioso ganha.
Em um mate em três, o lance calmo costuma ficar no segundo lugar. O primeiro xeque leva o rei ao lugar certo. O lance calmo fecha a porta. O último dá o mate. Se você achar um primeiro xeque bom e não achar outro xeque depois, não descarte a ideia: procure a porta.
? Depois do seu lance calmo, o adversário pode dar dois xeques inúteis antes do mate. Isso muda o resultado? | Não, se eu responder sem estragar a rede / Sim, salva a partida / Sim, vira empate | São xeques de despedida. Mas responda com cuidado: um rei mal movido pode bloquear a sua própria linha de mate.
Como calcular respostas a um lance sem xeque? Elas são muitas. Reduza pelo objetivo: só importam os lances que impedem o mate ou que dão xeque. Todos os outros perdem na hora. De trinta respostas possíveis, sobram duas ou três para conferir.
#11.12
> 8/2k5/2n5/2P5/8/4B3/3K4/8|c6 c5|O cavalo é o melhor bloqueador, porque continua atacando outras casas enquanto fica parado na frente do peão. O bispo também serve. A torre e a dama são ruins nessa tarefa: valem demais para ficar paradas e podem ser expulsas por peças menores.
Em posições calmas, o tempo trabalha para quem tem um plano. Faça uma lista das suas peças, da melhor para a pior. Pegue a última da lista e pergunte onde ela seria feliz. Leve-a até lá, mesmo que demore três lances. Depois refaça a lista.
? = | O cavalo preto bloqueia o seu peão passado de c5. Como você continua? | Atacar ou trocar o bloqueador / Empurrar o peão assim mesmo / Esquecer o peão | O peão só anda quando a casa da frente fica livre. Troque o seu bispo ou o seu cavalo pelo bloqueador, ou expulse-o com o rei.
Um sinal de impaciência é avançar um peão só para “fazer alguma coisa”. Antes, conte até três e pergunte que casa ele deixa fraca. Se não houver pressa, um lance de peça é quase sempre mais seguro, porque pode ser desfeito.
#11.13
> 6k1/p4ppp/8/3p4/8/8/PP3PPP/6K1|a7 d5|Complete a coleção de defeitos. Peão <b>isolado</b>: não tem peões amigos nas colunas vizinhas. Aqui as pretas têm dois, em a7 e d5. Nenhum dos dois pode ser defendido por outro peão, então peças precisam fazer esse trabalho.
> 6k1/p4ppp/1p6/2pP4/2P5/8/P4PPP/6K1|d5 c4|E agora uma qualidade. O peão branco de d5 é passado e protegido pelo de c4. Um <b>peão passado protegido</b> é um tesouro no final: o rei preto precisa ficar sempre perto dele, e o seu rei fica livre para passear.
? Você pode capturar de volta com o peão da coluna “b” ou com o da coluna “d”, em c3. Uma regra antiga ajuda. Qual? | Capturar em direção ao centro / Capturar em direção à borda / Tanto faz | Peões perto do centro controlam casas mais importantes. Há exceções, quando a outra captura abre uma coluna útil, mas na dúvida vá para o centro.
Defeitos de peões só contam se puderem ser atacados. Um peão isolado em uma coluna fechada, longe de tudo, quase não incomoda. O mesmo peão em uma coluna aberta, com uma torre na frente, é um problema sério. Olhe o defeito e pergunte quem chega até ele.
#11.14
Este nível falou de lances que não fazem barulho: o lance silencioso, a prevenção, o lance de espera, o bloqueio, a melhora da pior peça. Nenhum deles aparece na lista de xeques e capturas. É por isso que eles separam quem sabe dar golpes de quem sabe jogar.
? Qual destas frases descreve melhor um lance de espera em um final? | Um lance que mantém tudo igual e passa a vez ao adversário / Um lance que ameaça mate / Um lance para descansar | Ele só funciona quando o outro lado piora ao jogar. Se o adversário também tem lances neutros, você apenas esperou.
> RUYM|c1 b1d2 h2h3|Experimente os hábitos nesta posição que você já viu. O que as pretas querem? Talvez cravar o seu cavalo com o bispo em g4. O seu plano é avançar em d4. O lance h3, jogado por quase todos os grandes mestres, atende às duas coisas.
! = | h2h3,d2d4,a2a4,d2d3 | Jogue um bom lance para as brancas. | O lance h3 impede a cravada antes de ela existir, e d4 virá com mais força. Um lance silencioso pode ser o mais jogado de uma abertura inteira.
#11.9 <
Um plano tem três partes: um <b>alvo</b>, um <b>caminho</b> e as <b>peças</b> que vão percorrê-lo. “Quero atacar o peão de d5, pela coluna “d”, com as duas torres e o cavalo em c3.” Se você consegue dizer a frase inteira, tem um plano. Se só diz a primeira parte, tem um desejo.
Reveja o plano a cada troca de peças. Um peão fraco fica mais fraco quando saem as peças que o defendem. E aceite mudar: se o adversário resolveu o problema do primeiro alvo, ele quase sempre criou outro em algum lugar.
#11.15 <
Defender com recursos é uma arte. Mantenha as peças juntas e protegidas. Troque os atacantes dele, não os defensores seus. Procure sempre um contra-ataque, mesmo pequeno, para ele não ficar à vontade. E use as armas do nível: perpétuo, afogamento, torre ativa.
Se a partida contra o Otto estiver igual, não force. Ele joga bem quando você se expõe. Melhore as peças, feche as casas que ele quer usar e espere um peão fraco aparecer. Depois trabalhe contra esse peão até o fim.
#12.1
Avalie sempre na mesma ordem. <b>Material</b>: quem tem mais? <b>Reis</b>: qual está mais exposto? <b>Atividade</b>: quais peças trabalham? <b>Peões</b>: onde estão os fracos e os passados? <b>Espaço</b>: quem tem mais casas para manobrar? A ordem evita esquecer o principal.
> 2r2rk1/pp3ppp/4b3/3p4/8/2P2N2/PP3PPP/R3R1K1|e6 f3 d5 c8|Pratique aqui. Material: cada lado tem duas torres e uma peça leve. Reis: os dois seguros. Atividade: a torre de e1 tem a coluna aberta. Peões: o de d5 é isolado. Espaço: parecido. Conclusão: as brancas estão um pouco melhor, e o alvo é d5.
? = | Dessa avaliação, que lance nasce naturalmente? | Levar o cavalo a d4, na frente do peão fraco / Avançar os peões do meu roque / Trocar o cavalo por um peão | O cavalo bloqueia o peão e ataca o bispo de e6. Avaliar não é um exercício separado: a avaliação já aponta o plano.
! = | f3d4 | Jogue esse lance. | De d4, o cavalo não pode ser atacado por nenhum peão preto. Ele pode trocar o bispo que defende d5, e então o peão fica ainda mais fraco.
Quem está melhor deve manter a pressão e evitar trocas que aliviem o adversário. Quem está pior deve trocar peças ativas e buscar complicações. Se está igual, melhore a pior peça. A avaliação serve para isto: escolher o tipo de lance antes de escolher o lance.
#12.2
> BYRNE|g4e6 c5b6 e6c4|Nova York, 1956. Bobby Fischer, com 13 anos, joga de pretas contra Donald Byrne. O bispo branco ataca a dama preta em b6. Em vez de salvá-la, Fischer jogou o outro bispo para e6. Essa partida ganhou o apelido de <b>partida do século</b>.
! = | g4e6;c5b6 | Você é Fischer. Ofereça a dama. | As brancas aceitaram. Agora começa um moinho, com bispo e cavalo no lugar da torre.
! = | e6c4;f1g1 | Capture o bispo de c4 com xeque. | O rei só tinha uma casa.
! = | c3e2;g1f1 | Xeque de cavalo. | O rei voltou, e a frente do bispo está pronta para abrir.
! = | e2d4;f1g1 | Saia com o cavalo capturando um peão. O bispo dá o xeque. | Xeque descoberto com ganho de material. O rei preto está seguro, e o branco vai de um lado para o outro.
Fischer repetiu os xeques, recolheu peças e ficou com uma torre, dois bispos e um peão pela dama. Parece igual na tabela, mas as peças dele trabalhavam juntas, e a dama branca ficou longe, sem alvos. No lance 41, ele deu mate.
#12.3
> 2r3k1/5ppp/8/8/8/8/1R3PPP/1R4K1|b2b7 b1b7|Coluna aberta, torre na coluna, torre dobrada, entrada na sétima. Essa é a escada das torres. Cada degrau prepara o seguinte. Dobrar significa pôr as duas na mesma coluna, e então o adversário não consegue mais disputá-la com uma só.
E quando não há coluna aberta? Use uma <b>semiaberta</b>, aquela em que só o adversário tem peão. A torre não passa, mas ataca esse peão o tempo todo. Ou abra uma coluna trocando peões, do lado em que as suas torres já estão.
! 3r2k1/pp3pp1/7p/8/8/8/PP3PPP/3RR1K1 | d1d8 | As duas torres brancas contra uma preta. A torre de d8 disputa a coluna. Resolva isso de uma vez. | A torre preta foi capturada, e ninguém a protegia. Antes de disputar uma coluna, conte quem defende a sua torre nela.
? A sua torre está na sétima fileira e ataca dois peões. O adversário os defende com a torre dele, que ficou parada. Você ganhou alguma coisa? | Sim: a torre dele virou defensora, e a minha é ativa / Não, nada foi capturado / Só se eu der xeque | Essa diferença permite que o seu rei avance sem medo. Nos finais de torre, atividade rende juros a cada lance.
Decisões difíceis ficam mais fáceis com um critério. Entre dois lances, prefira o que dá mais trabalho às suas peças paradas. Entre duas trocas, prefira a que deixa a pior peça do adversário no tabuleiro. Critérios não acertam sempre, mas evitam a paralisia.
#12.4
> r4rk1/ppp2ppp/8/8/6nq/8/PPP2PPP/R1BQ1RK1|h4h2 g4h2|Treine a defesa. As pretas ameaçam mate em h2, com a dama apoiada pelo cavalo. Seja frio e liste: posso capturar o cavalo? Posso defender h2? Posso atacar a dama? Uma dessas respostas resolve tudo.
! = | c1f4,h2h3 | Capturar o cavalo com a dama não serve: a dama preta protege g4. Defenda h2 de outro jeito. | O bispo em f4 vigia h2 e entra no jogo. O peão em h3 também resolve. Você conferiu a captura primeiro, viu que falhava e passou para a próxima pergunta.
O medo faz a gente ver fantasmas. Separe as ameaças reais das que só parecem. Para cada uma, pergunte: se eu passar a vez, o que ele faz de verdade? Se a resposta for nada de grave, continue o seu plano. Se for mate, pare tudo.
? Você está sob ataque, com uma torre a mais. O adversário tem dama e bispo perto do seu rei. Você pode dar a torre pelo bispo. É uma boa ideia? | Sim, se o ataque acabar: continuo na frente ou igual / Nunca devolva material / Só se ele pedir | Material a mais é uma reserva para gastar. Trocar parte dela por segurança é o que os campeões fazem quando estão ganhando.
Levar o rei embora também conta como defesa. Se o perigo está no lado do roque, às vezes o rei caminha para o centro ou até o outro lado, atrás dos peões. Faça isso cedo, quando ainda há casas livres, e não com xeques chovendo.
#12.5
> 7K/8/k1P5/7p/8/8/8/8|h8g7 h5 c6|Um milagre de precisão, composto por Richard Réti em 1921. É a vez das brancas. O rei branco está longe do peão preto, e o rei preto está perto do peão branco. Parece perdido. Mas um rei pode perseguir dois objetivos ao mesmo tempo.
! = | h8g7;h5h4 | Caminhe na diagonal: aproxime-se do peão preto e também do seu. | O peão preto correu. O seu rei ainda está fora do quadrado dele, mas ficou mais perto dos dois lados.
! = | g7f6;h4h3 | Continue na diagonal. | De novo o rei se aproximou dos dois peões. As pretas precisam escolher.
! = | f6e6,f6e7 | Agora o peão preto está longe. Ajude o seu. | O seu peão vai virar dama no mesmo momento que o deles: empate. Nenhum outro primeiro lance salvava a partida.
A lição de Réti vale para o jogo inteiro: o melhor lance costuma servir a dois objetivos. Defende e ataca, desenvolve e ameaça, aproxima de um lado sem abandonar o outro. Quando estiver em dúvida entre dois lances, conte quantas coisas cada um faz.
? Dois lances parecem ganhar. Um deles deixa uma única defesa para o adversário, e você a viu. O outro não deixa nenhuma. Qual jogar? | O que não deixa nenhuma / O primeiro, porque ele não vai ver / O mais rápido | Contar com o erro do outro é um vício. Precisão é escolher o caminho que funciona contra a melhor resposta.
#12.6
> 3k4/8/2K5/8/8/8/8/4R3|e1 c6|Aplique a ideia perto do fim. O rei preto está em d8, o seu em c6, a um passo de cavalo, e a torre fecha a coluna “e”. O rei preto só tem a casa c8. Se for a vez dele, irá para lá e ficará de frente para o seu.
! = | e1e2,e1e3,e1e4,e1e5,e1e6;d8c8 | Mas a vez é sua. Passe a vez sem abrir a coluna “e”. | O rei preto teve de ir para c8, bem na frente do seu.
! = | e2e8 | Dê o mate com a torre na última fileira. | Foi um lance de espera e um mate. Sem o lance de espera, o rei escaparia ao cerco, e você gastaria muitos lances a mais.
Um cuidado ao esperar: o lance não pode mudar nada importante. A torre continua na mesma coluna, longe do rei preto, e segura. Se ela passar perto demais, ele a ataca, e o lance de espera vira um lance de fuga.
O número máximo para dar este mate, com jogo perfeito, é 16 lances. Você não precisa chegar a isso. Menos de 25 já mostra domínio. E lembre da regra dos 50 lances: enrolando com xeques inúteis, é possível perder a vitória.
#12.7
> 3r2k1/1P3ppp/8/8/8/8/5PPP/2R3K1|c1c8 b7c8|Reveja uma posição conhecida com este olhar. A torre se oferece em c8: é um <b>desvio</b>. O peão captura em c8 e vira dama: é uma <b>promoção</b>. O rei está preso atrás dos peões: é o <b>mate do corredor</b>. Três ideias em dois lances.
? = | Se o rei preto tivesse a casa h7 livre, o que mudaria? | Não seria mate, mas eu teria uma dama a mais / Nada / Eu perderia | Quando uma ideia da corrente falha, veja se as outras ainda rendem. Aqui o desvio continuaria ganhando material.
Para achar correntes de golpes, não procure a corrente inteira. Procure o primeiro elo que obriga uma resposta. Jogue-o na cabeça e olhe a posição nova como se fosse outro problema, sem lembrar do anterior. Muitas vezes o segundo golpe é simples, e só estava escondido.
! 3r3k/6pp/8/4N3/8/1Q6/6PP/6K1 | e5f7;h8g8 | Comece com um garfo que também prepara o mate sufocado. | O rei foi para g8. Você já ganhou a torre de d8, se quiser. Mas olhe de novo.
! = | f7h6;g8h8 | Xeque duplo. | Você conhece esta música: dama e cavalo contra o rei no canto.
! = | b3g8;d8g8 | Ofereça a dama. | A torre de d8 foi obrigada a capturar e tapou a última casa.
! = | h6f7 | Termine. | Garfo, xeque duplo, atração e mate sufocado: quatro ideias que você aprendeu em níveis diferentes, na mesma sequência.
#12.8
> 8/8/1KP5/3r4/8/8/8/k7|c6c7 d5d6|Um lance invisível famoso está na <b>posição de Saavedra</b>, de 1895. As brancas têm só um peão contra uma torre. Parece que no máximo empatam. O padre espanhol Fernando Saavedra, que vivia em Glasgow, achou a vitória.
! = | c6c7;d5d6 | Avance o peão. | A torre preta deu xeque. O rei precisa escapar sem perder o peão.
! = | b6b5;d6d5 | Desça com o rei, para a torre não chegar à coluna “c”. | Outro xeque. Continue descendo.
! = | b5b4;d5d4 | Mais uma vez. | A torre continua dando xeques pela coluna “d”.
! = | b4b3;d4d3 | De novo. | Agora os xeques estão acabando.
! = | b3c2;d3d4 | Ataque a torre e fique na frente da coluna. | Uma armadilha: se você promover a dama, a torre dá xeque em c4, a dama captura, e o rei preto fica afogado.
! = | c7c8r | Ache a promoção invisível. | Uma torre! Ela ameaça mate em a8. A única defesa é a torre preta em a4, e então o seu rei vai a b3 e ataca a torre e o mate ao mesmo tempo. Não há salvação.
Por que ninguém via? Porque todos promovem à dama sem pensar. O cérebro economiza esforço com hábitos. Nos momentos decisivos, questione o automático: preciso mesmo capturar? Preciso mesmo da dama? Preciso mesmo avançar?
#12.10
Os finais de mestre repetem três temas. <b>Rei ativo</b>: ele anda para o centro e depois para o alvo. <b>Torre ativa</b>: atrás dos peões, na sétima fileira ou cortando o rei adversário. <b>Peão passado</b>: quanto mais longe do rei adversário, melhor. Quando os três concordam, a vitória costuma vir.
> 8/R4pk1/P5p1/8/8/6P1/r4P2/6K1|a7 a6 a2|A exceção que ensina. Aqui a torre branca está na frente do próprio peão, e a preta está atrás. Se a torre branca sair, perde o peão. Por isso, com um peão a mais, este final costuma empatar. Torres ficam atrás.
? = | Como as brancas podem tentar ganhar mesmo assim? | Levar o rei até o peão, para libertar a torre / Avançar o peão sem ajuda / Trocar o peão da ponta | O rei caminha até b6 e assume a proteção. O adversário usa esse tempo para atacar os peões que ficaram sem rei. É uma corrida, e é preciso contar.
> 3r4/8/4k3/R7/3p4/3K4/8/8|a5 e6 d3|Cortar o rei é outra arma. A sua torre em a5 fecha a fileira 5, e o rei preto não consegue descer para ajudar o peão. O seu rei bloqueia na frente. Muitos finais com um peão a menos se salvam assim.
Estude finais em pequenas doses. Uma posição por semana, jogada dos dois lados, vale mais do que um livro lido de uma vez. Comece por três: rei e peão contra rei, Lucena e Philidor. Você já conhece as três.
#12.11
> LASKER|d3h7 h5|Amsterdã, 1889. Emanuel Lasker, de brancas, contra Bauer. Os dois bispos brancos apontam para o rei preto. O cavalo de h5 acabou de capturar outro cavalo. Em vez de capturar de volta, Lasker começou um ataque que virou modelo.
! = | d3h7;g8h7 | Primeiro bispo. | O rei capturou e saiu do abrigo.
! = | e2h5;h7g8 | Agora a dama captura com xeque. | O rei voltou. A dama sozinha não dá mate, então falta mais um passo.
! = | e5g7;g8g7 | Segundo bispo. | O abrigo sumiu. Lasker deu dois bispos para tirar dois peões. É o <b>sacrifício dos dois bispos</b>.
! = | h5g4;g7h7 | Dê xeque para controlar a coluna “g”. | O rei não pode ir para f6, porque a dama em g5 daria mate. Ele ficou preso na borda.
! = | f1f3 | Falta a última peça. Traga a torre pela terceira fileira. | Um lance calmo, no meio do ataque. A ameaça é xeque na coluna “h”. Para não levar mate, as pretas tiveram de entregar a dama.
Veja os três passos nessa partida. <b>Preparar</b>: dois bispos e dama apontados, torre com a terceira fileira livre. <b>Abrir</b>: os dois bispos tiraram os peões de h7 e g7. <b>Executar</b>: dama e torre contra um rei sem abrigo. A torre foi a peça que fez o ataque funcionar.
? Por que Lasker não começou com o bispo em g7? | A ordem importa: o primeiro sacrifício tinha de trazer a dama com xeque / Por gosto / Porque g7 estava vazio | Cada lance precisava manter o rei ocupado. Se o primeiro não desse xeque, as pretas teriam tempo de se defender.
#12.12
> 5rk1/5ppp/8/3N4/8/8/2Q2PPP/6K1|d5e7 d5f6 c2h7|Dama e cavalo formam a melhor dupla de ataque, porque um faz o que o outro não consegue. O cavalo entra em e7 ou f6 com xeque, a dama ataca h7. Em finais com dama, ter um cavalo costuma ser melhor do que ter um bispo.
> 6k1/5ppp/8/8/8/3B4/5PPP/3R2K1|d3 d1|Torre e bispo também se completam: um nas linhas retas, o outro nas diagonais. Torre e cavalo são um pouco menos ágeis juntos. Duas torres são fortes em colunas abertas. Saber disso ajuda a escolher o que trocar.
? Você tem dama e cavalo, e o adversário tem dama e bispo. O rei dele está exposto. Trocar as damas ajuda você? | Não: perco a minha dupla de ataque / Sim, sempre / Sim, porque o cavalo é lento | Cada troca desfaz uma dupla. Antes de trocar, pergunte qual das duas equipes sente mais falta da peça que sai.
Falta de coordenação tem sinais. Duas peças suas tapam uma à outra. Uma torre está presa atrás de um bispo. O cavalo protege algo que o peão já protegia. Quando notar isso, gaste um lance para arrumar. Peças arrumadas acham golpes sozinhas.
! r5k1/5ppp/8/8/8/2N5/5PPP/R2R2K1 | a1a8 | Um teste simples de trabalho em equipe. A torre preta de a8 está na coluna da sua. Quem apoia quem? | Você capturou a torre com xeque-mate. A torre de d1 nem precisou ajudar, mas estava pronta para entrar em d8.
#12.13
Mais algumas perguntas antes do último chefe. Não tenha pressa. Se alguma resposta não vier, volte depois à etapa em que a ideia apareceu. Rever é parte de aprender, e ninguém guarda doze níveis de uma vez.
! 6k1/5ppp/8/8/8/8/1r3PPP/2R3K1 | c1c8 | Esta vem do nível 2. Jogue sem calcular muito. | Mate do corredor. Na primeira vez, você precisou de uma explicação. Agora viu sozinho.
! 3q3k/6pp/8/4N3/8/8/6PP/6K1 | e5f7 | Nível 3. Que golpe é este? | Garfo de cavalo: rei em h8 e dama em d8. O mesmo lance, dez níveis depois, leva um segundo.
! 4k3/8/2q5/8/P7/8/4B3/4K3 | e2b5 | Nível 4. A dama preta está na mesma diagonal que o rei. Prenda-a. | Cravada. A dama não pode sair da diagonal, e o peão de a4 protege o bispo. O melhor que as pretas conseguem é trocar a dama por um bispo.
? No nível 7, você aprendeu uma regra para torres e peões passados. Qual é? | A torre fica atrás do peão / A torre fica na frente / A torre fica ao lado do rei | Atrás do seu, para empurrá-lo. Atrás do dele, para segurá-lo. Foi uma das regras mais úteis da jornada.
#12.14
O computador não sente medo, não se cansa e não se distrai. Por isso ele é um bom professor e um mau exemplo. Ele acha lances que exigem dez jogadas perfeitas. Para você, o melhor lance é o que você entende e consegue continuar.
? Você analisou uma partida sua, e o computador marcou doze erros. Como aproveitar isso? | Escolher um ou dois e entender o motivo / Decorar os doze / Não olhar mais | Um erro compreendido por partida, durante um ano, muda completamente o seu jogo. Comece pelo primeiro que mudou o resultado.
Um plano para depois da jornada. Jogue partidas com tempo para pensar. Analise cada derrota sozinho antes de ligar o computador. Resolva alguns problemas por dia. Estude um final por semana. Ensine alguém: explicar é o melhor teste do que você sabe.
#12.9 <
Quando a posição está parada, use o tempo para três tarefas. Melhorar a pior peça. Abrir uma saída para o rei. Pôr os peões em casas da cor contrária à do seu bispo, para não atrapalhá-lo. São lances pequenos, e dez deles valem uma vantagem.
Nesta partida, anote mentalmente o momento em que você ficou sem ideias. Depois volte a ele e procure o que os dois lados podiam fazer. Quase todo meio-jogo tem um plano escondido, e achá-lo com calma prepara o olho para a próxima vez.
#12.15 <
Revise a sua rotina completa. No lance do adversário: o que ele quer, o que atacou, o que soltou. No seu lance: xeques, capturas, ameaças. Sem golpe: avalie, melhore a pior peça, siga o plano. Antes de soltar a peça: a casa é segura? Tudo o que você estudou cabe nessas quatro linhas.
A Vera raramente erra sozinha. Dê a ela problemas: dois alvos, um rei sem saída, um peão passado. Se perder, analise e tente outra vez. Ninguém vence um adversário forte na primeira tentativa, e cada partida contra ele ensina mais do que dez vitórias fáceis.
`;
const quadroValores = () => `<span class="vals">${[['p', 1, 'Peão'], ['n', 3, 'Cavalo'], ['b', 3, 'Bispo'], ['r', 5, 'Torre'], ['q', 9, 'Dama']].map(([p, n, t]) => `<span><b class="vp">${ic('w' + p)}</b><small>${t}</small><b class="vn">${ic('wp').repeat(n)}</b><em>${n}</em></span>`).join('')}</span>`;
function leFundo(txt, Ch) {
  const P = f => f === 'ini' ? new Ch().fen() : f.split(' ').length > 2 ? f : f + (/ [wb]$/.test(f) ? '' : ' w') + ' - - 0 1', NOME = NOMES_F, out = []; let et, base = null, ult = null, lt = [], novo = false;
  const puro = t => t.replace(/<[^>]*>/g, '').replace('{valores}', ''), fecha = () => { if (!lt.length) return; const z = lt.pop(); et.ps.push({ f: z.f || 0, ...(lt.length ? { i: lt.map(monta) } : {}), t: z.t, ...(z.m ? { c: z.m.split(' ').filter(x => x.length === 2).join(' '), a: z.m.split(' ').filter(x => x.length === 4).join(' ') } : {}) }); lt = []; }, monta = x => x.f ? `${x.f}|${x.m}|${x.t}` : x.t;
  const pos = f => { f = f.trim(); return f === '=' ? ult : P(NOME[f] || f); };
  for (const l of txt.split('\n')) {
    if (!l.trim()) continue;
    if (l[0] === '#') { if (et) fecha(); const [n, m = ''] = l.slice(1).split(' '), [u, k] = n.split('.').map(Number); et = { u: u - 1, k: k - 1, m, ps: [] }; out.push(et); base = ult = null; continue; }
    const c = l[0], x = l.slice(2).split('|').map(s => s.trim());
    if (c === '>') { const t = x.pop(), m = x.pop() || ''; if (x.length) { base = ult = pos(x[0]); } lt.push({ f: base, m, t }); continue; }
    if (c !== '?' && c !== '!' && c !== '@') { const b = base && puro(l).length <= 265 && !l.startsWith('{') ? base : null; lt.push({ f: b, m: '', t: l }); continue; }
    const f = c === '?' ? x.length === 4 ? pos(x.shift()) : null : pos(x.shift()); let p;
    const junta = f && lt.length && lt.every(y => y.f === f); if (!junta) fecha();
    p = { f: f || 0 }; if (junta) { p.i = lt.map(monta); lt = []; }
    if (c === '?') { p.t = x[0]; p.q = x[1].split(' / '); p.ok = x[2]; }
    else if (c === '@') { p.s = x[0]; p.t = x[1]; p.ok = x[2]; if (x[3]) p.no = x[3]; }
    else { const [js, r] = x[0].split(';'); p.j = js.trim().split(',').join('|'); if (r) p.r = r.trim().split(',')[0]; p.t = x[1]; p.ok = x[2]; if (x[3]) p.no = x[3]; const g = new Ch(f, { skipValidation: true }); for (const u of [p.j.split('|')[0], p.r].filter(Boolean)) g.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); ult = g.fen(); }
    et.ps.push(p); base = null; if (f && c !== '!') ult = f;
  }
  fecha(); return out;
}
const NOMES_F = {
  LASKER: 'r4rk1/1b2bppp/ppq1p3/2ppB2n/5P2/1P1BP3/P1PPQ1PP/R4RK1 w - - 0 15', ANDER: '1r2k1r1/pbppnp1p/1bn2P2/8/Q7/B1PB1q2/P4PPP/3RR1K1 w - - 0 20',
  BYRNE: 'r3r1k1/pp3pbp/1qp3p1/2B5/2BP2b1/Q1n2N2/P4PPP/3R1K1R b - - 3 17', GRECO: 'r1bqk2r/ppp2ppp/2n5/3n4/2BP4/5N2/PP1N1PPP/R2QK2R w KQkq - 0 10',
  FIGADO: 'r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6', LOND: 'rnbqk2r/ppp2ppp/3bpn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq - 2 5',
  RUYM: 'r1bq1rk1/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 w - - 1 9', CARO: 'r2qkbnr/pp1nppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R w KQkq - 2 8',
  CAROE: 'rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3', ESC: 'rn2kb1r/pp2pppp/2p2n2/q4b2/2BP4/2N2N2/PPP2PPP/R1BQK2R w KQkq - 2 7',
  GDR: 'r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/2RQKB1R b K - 4 7', GDE: 'r1bq1rk1/pp1nbppp/2p2n2/3p2B1/3P4/2NBP3/PPQ1NPPP/R3K2R b KQ - 4 9', GDA: 'rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 6'
};
for (const e of leFundo(FUNDO, Chess)) { const a = TEORIA[e.u][e.k]; e.m === '<<' ? a.unshift(...e.ps) : e.m === '<' ? a.splice(a.length - 1, 0, ...e.ps) : a.push(...e.ps); }
{ const q = quadroValores(), poe = s => s?.replace?.('{valores}', q) ?? s; for (const N of TEORIA) for (const a of N) for (const p of a) { p.t = poe(p.t); if (p.i) p.i = p.i.map(poe); } AULA0.splice(12, 0, { f: 0, t: q + 'Guarde este quadro. Ao lado de cada peça estão os peões que ela vale. O rei fica de fora, porque perder o rei é perder a partida.' }); }
