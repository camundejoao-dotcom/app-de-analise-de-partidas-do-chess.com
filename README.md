# Lance a Lance

Xadrez com a sua turma: partidas online, grupos, torneios, problema do dia, bots e treinos, uma jornada de 180 etapas, além do relatório das partidas públicas do Chess.com. A análise roda no aparelho; a parte social usa o servidor em `servidor/`.

- `npm install && npm run build`: gera `dist/index.html`, o aplicativo em um arquivo só. Abra com dois cliques ou publique em qualquer hospedagem estática. A pasta `dist` não fica no repositório.
- O código fica em `src/`. Gere de novo depois de mudar algo.
- `node tools-demo.js . 36`: recria as partidas de exemplo (leva uns 5 minutos).
- `src/problemas.txt`: problemas do banco aberto do Lichess (CC0), escolhidos por `ferramentas/problemas.js`.
- Fonte Montserrat (licença OFL, em `src/fontes/`).
- Estilos de peças Sertão, Cordel, Talho, Duas tintas e Gravura de traço: desenhos próprios, gerados por `ferramentas/pecas/gera.py` (GPL-3.0). As clássicas são de Colin M.L. Burnett.
- Sons em `src/sons/`: gravações livres (CC0 e CC BY 3.0), com autores em `src/sons/CREDITOS.md`.
- `src/mapas`: mapas da jornada, gerados por `ferramentas/mapas` (fontes e licenças no LEIA-ME de lá).
- `android/build.sh`: gera o APK em `dist/`. As ferramentas e variáveis necessárias estão no início do script. A chave de assinatura nunca vai para o repositório.
- `android/pacote.sh`: prepara a atualização assinada da branch `download`, que o app instalado baixa sozinho.
- Licença: GPL-3.0 (por causa do Stockfish e das peças). Se publicar o app, ofereça também o código-fonte.

## Jogar online

A pasta `servidor/` tem o servidor de contas, amigos, desafios, partidas e chat (Cloudflare Workers com um Durable Object). O endereço dele vai em `"servidor"` no `package.json`; vazio, a aba Jogar não aparece.

[![Publicar na Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/camundejoao-dotcom/app-de-analise-de-partidas-do-chess.com/tree/main/servidor)

Para testar no computador: `cd servidor && npm install && npm run dev` e, em outro terminal, `npm test`.
