#!/usr/bin/env bash
# Monta em $1 os arquivos da branch "download": APK + atualização assinada que o app baixa sozinho.
# Uso: android/pacote.sh PASTA "O que mudou" [versão mínima do APK, se a parte Android mudou]
# Antes: aumente "version" e "build" no package.json e rode android/build.sh. Precisa de KEYSTORE e KEYPASS.
set -euo pipefail
cd "$(dirname "$0")/.."; O=$1; NOTA=$2; V=$(node -p "require('./package.json').build"); NOME=$(node -p "require('./package.json').version.replace(/\.0$/,'')"); MIN=${3:-3}
mkdir -p "$O"; rm -f "$O"/app-*.html.gz; cp dist/lance-a-lance.apk "$O/"; gzip -9nc dist/index.html > "$O/app-$V.html.gz"
SHA=$(sha256sum dist/index.html | cut -d' ' -f1)
SIG=$(printf '%s\n%s\n%s\n%s\n%s' "$V" "$MIN" "$NOME" "$NOTA" "$SHA" | openssl dgst -sha256 -sign <(openssl pkcs12 -in "$KEYSTORE" -passin env:KEYPASS -nodes -nocerts 2>/dev/null) | od -An -v -tx1 | tr -d ' \n')
printf 'versao=%s\napk=%s\nnome=%s\nnota=%s\nsha256=%s\nassinatura=%s\n' "$V" "$MIN" "$NOME" "$NOTA" "$SHA" "$SIG" > "$O/atualizacao.txt"
