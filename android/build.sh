#!/usr/bin/env bash
# Gera dist/lance-a-lance.apk. Precisa de: aapt2, zipalign, apksigner, JDK e gradle (só para baixar as bibliotecas)
# ANDROID_JAR = android.jar (ou android-all do Robolectric); KEYSTORE e KEYPASS = chave de assinatura (nunca no repositório)
set -euo pipefail
cd "$(dirname "$0")/.."; T=$(mktemp -d); mkdir -p "$T/assets" "$T/c" "$T/res" "$T/dex"
L=android/libs-gradle/build/libs; [ -d $L/manif ] || gradle -q --no-daemon -p android/libs-gradle baixa
JH="$(dirname "$(dirname "$(readlink -f "$(command -v javac)")")")" # o android-all não traz java.*; sem ele o R8 erra os tipos
V="$(node -p "require('./package.json').build")"; N="$(node -p "require('./package.json').version.replace(/\\.0$/,'')")"
npm run -s build; cp dist/index.html "$T/assets/"
# bibliotecas: cada .aar traz classes, telas, manifesto e regras
CP="$ANDROID_JAR"; J=(); MAN=(); PRO=(); PAC=""
for f in $L/app/*.jar; do J+=("$f"); done
for f in $L/app/*.aar; do d="$T/aar/$(basename "$f" .aar)"; mkdir -p "$d"; unzip -q "$f" -d "$d"; [ -f "$d/classes.jar" ] && J+=("$d/classes.jar"); for j in "$d"/libs/*.jar; do [ -f "$j" ] && J+=("$j"); done
  MAN+=("$d/AndroidManifest.xml"); [ -f "$d/proguard.txt" ] && PRO+=(--pg-conf "$d/proguard.txt"); PAC="$PAC:$(grep -o 'package="[^"]*"' "$d/AndroidManifest.xml" | head -1 | cut -d'"' -f2)"
  [ -n "$(ls -A "$d/res" 2>/dev/null)" ] && aapt2 compile --dir "$d/res" -o "$T/res/$(basename "$d").zip"; done
java -cp "$(ls $L/manif/*.jar | tr '\n' ':')" com.android.manifmerger.Merger --main android/AndroidManifest.xml --libs "$(IFS=:; echo "${MAN[*]}")" --property PACKAGE=br.lancealance.app --property MIN_SDK_VERSION=24 --property TARGET_SDK_VERSION=34 --out "$T/AndroidManifest.xml" --log WARNING
aapt2 compile --dir android/res -o "$T/app.zip"
aapt2 link -I "$ANDROID_JAR" --manifest "$T/AndroidManifest.xml" --min-sdk-version 24 --target-sdk-version 34 --version-code "$V" --version-name "$N" --auto-add-overlay --extra-packages "${PAC#:}" --proguard "$T/aapt.pro" -A "$T/assets" --java "$T/r" -o "$T/a.apk" $(ls "$T"/res/*.zip) "$T/app.zip"
CP="$CP:$(IFS=:; echo "${J[*]}")"
javac -nowarn --release 8 -cp "$CP" -d "$T/c" $(find android/java "$T/r" -name '*.java')
(cd "$T/c" && zip -qr ../app.jar .)
java -cp $L/r8/r8-*.jar com.android.tools.r8.R8 --release --min-api 24 --lib "$ANDROID_JAR" --lib "$JH" --output "$T/dex" --pg-conf android/regras.pro --pg-conf "$T/aapt.pro" "${PRO[@]}" "$T/app.jar" "${J[@]}"
(cd "$T/dex" && zip -q ../a.apk classes*.dex)
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$KEYSTORE" --ks-pass env:KEYPASS --out dist/lance-a-lance.apk "$T/b.apk"
if [ -n "${MANTER:-}" ]; then echo "$T" > "$MANTER"; else rm -rf "$T"; fi
