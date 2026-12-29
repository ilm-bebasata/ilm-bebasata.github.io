#!/bin/bash
# بناء APK لتطبيق تيفيناغ (الأمازيغية) — نفس خط بناء حكايات
set -e
SRC="$(cd "$(dirname "$0")/.." && pwd)/tamazight"
WORK="${WORK:-/tmp/tifinagh-apk}"
KEYSTORE="${KEYSTORE:-/workspace/android/keys/hakayat2.jks}"
APPID="com.basata.tifinagh"
mkdir -p "$WORK/www"
rm -rf "$WORK/www"; mkdir -p "$WORK/www"
cp -r "$SRC/." "$WORK/www/"
cd "$WORK"
[ -f package.json ] || printf '{"name":"tifinagh","version":"1.0.0","private":true}\n' > package.json
[ -d node_modules/@capacitor ] || npm i --no-audit --no-fund @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6
printf '{"appId":"%s","appName":"Tifinagh","webDir":"www","server":{"androidScheme":"https"}}\n' "$APPID" > capacitor.config.json
[ -d android ] || npx cap add android
npx cap sync android
sed -i 's|<string name="app_name">[^<]*</string>|<string name="app_name">تيفيناغ</string>|' android/app/src/main/res/values/strings.xml
MA="android/app/src/main/java/com/basata/tifinagh/MainActivity.java"
if [ -f "$MA" ] && ! grep -q mediaPlaybackRequiresUserGesture "$MA"; then
python3 - "$MA" <<'HKPATCH'
import io,sys
p=sys.argv[1]; s=io.open(p,encoding='utf-8').read()
new = """public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(android.os.Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        try { getBridge().getWebView().getSettings().setMediaPlaybackRequiresUserGesture(false); } catch (Throwable t) {}
    }
}"""
s=s.replace("public class MainActivity extends BridgeActivity {}", new)
io.open(p,'w',encoding='utf-8').write(s)
HKPATCH
fi
grep -q 'signingConfigs' android/app/build.gradle || python3 - "$KEYSTORE" <<'PY'
import io,sys
p='android/app/build.gradle'; s=io.open(p).read(); ks=sys.argv[1]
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
