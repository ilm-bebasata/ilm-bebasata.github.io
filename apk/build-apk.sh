#!/bin/bash
# بناء APK لحكايات — Capacitor (WebView مستقل، المحتوى جوّه الحزمة)
# المتطلبات (كلها مجانية): JDK 17 + Android SDK (build-tools 34 + platform 34) + Gradle 8.7
#   JAVA_HOME=/workspace/android/jdk-17.0.21.1+2
#   ANDROID_HOME=/workspace/android/sdk
#   GRADLE_USER_HOME=/tmp/gradle-home
set -e
SRC="$(cd "$(dirname "$0")/.." && pwd)"      # ريبو حكايات
WORK="${WORK:-/tmp/apk}"                      # مكان البناء (مش في الريبو)
KEYSTORE="${KEYSTORE:-/workspace/android/keys/hakayat2.jks}"
APPID="com.basata.hakayat2"

mkdir -p "$WORK/www"
rsync -a --delete "$SRC/english/" "$WORK/www/" 2>/dev/null || { rm -rf "$WORK/www"; cp -r "$SRC/english" "$WORK/www"; }
cd "$WORK"
[ -d node_modules/@capacitor ] || npm i --no-audit --no-fund @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6
printf '{"appId":"%s","appName":"Hekayat","webDir":"www","server":{"androidScheme":"https"}}\n' "$APPID" > capacitor.config.json
[ -d android ] || npx cap add android
npx cap sync android
sed -i 's|<string name="app_name">[^<]*</string>|<string name="app_name">حكايات</string>|' android/app/src/main/res/values/strings.xml
grep -q 'signingConfigs' android/app/build.gradle || python3 - "$KEYSTORE" <<'PY'
import io,sys
p='android/app/build.gradle'; s=io.open(p).read()
ks=sys.argv[1]
s=s.replace("    buildTypes {", """    signingConfigs {
        release {
            storeFile file("%s")
            storePassword "hakayat2026"
            keyAlias "hakayat2"
            keyPassword "hakayat2026"
        }
    }
    buildTypes {""" % ks, 1)
s=s.replace("        release {\n            minifyEnabled false", "        release {\n            signingConfig signingConfigs.release\n            minifyEnabled false",1)
io.open(p,'w').write(s)
PY
cd android && ./gradlew --no-daemon -q assembleRelease
echo "APK: $WORK/android/app/build/outputs/apk/release/app-release.apk"
