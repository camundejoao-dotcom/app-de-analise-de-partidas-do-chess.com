#!/usr/bin/env bash
# Gera dist/lance-a-lance.apk. Precisa de: aapt2, dalvik-exchange, zipalign, apksigner, JDK
# ANDROID_JAR = android.jar (ou android-all do Robolectric); KEYSTORE e KEYPASS = chave de assinatura (nunca no repositório)
set -euo pipefail
cd "$(dirname "$0")/.."; T=$(mktemp -d); mkdir -p "$T/assets" "$T/c"
npm run -s build; cp dist/index.html "$T/assets/"
aapt2 compile --dir android/res -o "$T/res.zip"
aapt2 link -I "$ANDROID_JAR" --manifest android/AndroidManifest.xml --version-code "$(node -p "require('./package.json').build")" --version-name "$(node -p "require('./package.json').version.replace(/\\.0$/,'')")" -A "$T/assets" --java "$T/r" -o "$T/a.apk" "$T/res.zip"
javac -nowarn --release 8 -cp "$ANDROID_JAR" -d "$T/c" $(find android/java "$T/r" -name '*.java')
(cd "$T/c" && dalvik-exchange --dex --min-sdk-version=24 --output="$T/classes.dex" .)
(cd "$T" && zip -q a.apk classes.dex)
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$KEYSTORE" --ks-pass env:KEYPASS --out dist/lance-a-lance.apk "$T/b.apk"
rm -rf "$T"
