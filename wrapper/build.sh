#!/bin/sh
# Builds the signed Hekayat Android APK (Trusted Web Activity wrapper).
# Requirements: JDK 17+, Android build-tools 34 and platform android-34,
# and the release keystore (keystore.jks + keystore-password.txt, kept private).
set -e
BT=${BT:-$HOME/android/build-tools/34.0.0}
PLATFORM=${PLATFORM:-$HOME/android/platforms/android-34/android.jar}
JAVAC=${JAVAC:-javac}
KS=${KS:-keystore.jks}
KSPASS=${KSPASS:-keystore-password.txt}
OUT=${OUT:-Hekayat-1.0.1.apk}
VC=${VC:-2}
VN=${VN:-1.0.1}
cd "$(dirname "$0")"

rm -rf build && mkdir -p build/classes build/dex build/gen
"$BT/aapt2" compile --dir res -o build/res.zip
"$BT/aapt2" link -o build/base.apk -I "$PLATFORM" --manifest AndroidManifest.xml \
  -R build/res.zip --java build/gen --auto-add-overlay \
  --min-sdk-version 21 --target-sdk-version 34 --version-code "$VC" --version-name "$VN"
"$JAVAC" -source 8 -target 8 -nowarn -classpath "$PLATFORM" -d build/classes \
  src/io/github/ilmbebasata/hakayat/LauncherActivity.java
"$BT/d8" --lib "$PLATFORM" --min-api 21 --output build/dex \
  build/classes/io/github/ilmbebasata/hakayat/LauncherActivity.class
python3 - <<'PY'
import zipfile, shutil
shutil.copy('build/base.apk', 'build/unsigned.apk')
z = zipfile.ZipFile('build/unsigned.apk', 'a')
z.write('build/dex/classes.dex', 'classes.dex')
z.close()
PY
"$BT/zipalign" -f -p 4 build/unsigned.apk build/aligned.apk
cat "$KSPASS" "$KSPASS" > build/pass.txt
"$BT/apksigner" sign --ks "$KS" --ks-key-alias hakayat \
  --ks-pass file:build/pass.txt --key-pass file:build/pass.txt \
  --v1-signing-enabled true --v2-signing-enabled true \
  --out "$OUT" build/aligned.apk
"$BT/apksigner" verify --print-certs "$OUT"
