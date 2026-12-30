# Lance a Lance

Relatório e treino de xadrez a partir das partidas públicas do Chess.com. Roda inteiro no navegador, sem servidor nem chave.

- `npm install && npm run build`: gera `dist/index.html`, o aplicativo em um arquivo só. Abra com dois cliques ou publique em qualquer hospedagem estática. A pasta `dist` não fica no repositório.
- O código fica em `src/`. Gere de novo depois de mudar algo.
- `node tools-demo.js . 36`: recria as partidas de exemplo (leva uns 5 minutos).
- `android/build.sh`: gera o APK em `dist/`. As ferramentas e variáveis necessárias estão no início do script. A chave de assinatura nunca vai para o repositório.
- `android/pacote.sh`: prepara a atualização assinada da branch `download`, que o app instalado baixa sozinho.
- Licença: GPL-3.0 (por causa do Stockfish e das peças). Se publicar o app, ofereça também o código-fonte.
