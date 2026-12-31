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

# مصدر واحد للحقيقة لرقم النسخة: بصمة البيلد في english/hk-build.js
# (كان hk-build.js بيتطلب بـ?v=1 ثابت والكاش 10 دقايق، فالمتصفح بيفضل ماسك نسخة قديمة
# والشريط بيعرض رقم غلط. هنا الـ?v= وversionName/versionCode كلهم بيتزامنوا مع البصمة.)
BUILDSTR=$(grep -o "var BUILD = '[^']*'" "$SRC/english/hk-build.js" | sed "s/var BUILD = '//;s/'.*//")
BVER=$(printf '%s' "$BUILDSTR" | awk '{print $1}')
BCODE=$(printf '%s' "$BUILDSTR" | sed -n 's/.*build \([0-9]*\).*/\1/p')
if [ -z "$BVER" ] || [ -z "$BCODE" ]; then echo "BUILD REFUSED: مش لاقي بصمة صالحة في english/hk-build.js"; exit 4; fi
echo "build stamp: $BUILDSTR"
python3 - "$SRC/english/index.html" "$BCODE" <<'PYBUMP'
import io,sys,re
p,code=sys.argv[1],sys.argv[2]
s=io.open(p,encoding='utf-8').read()
s2=re.sub(r'hk-build\.js\?v=\d+', 'hk-build.js?v=%s' % code, s)
if s2!=s:
    io.open(p,'w',encoding='utf-8').write(s2)
    print("index.html: hk-build.js?v ->", code)
PYBUMP

# حارس الكروت: لو HK_DCARDS فقد أي كارت من cards-build/keys-baseline.txt البيلد بيقف هنا
# (المولّد قصّ المجموعة 150 → 102 بصمت وضيّع 48 كارت، فالحارس بيمنع تكرارها)
if ! node "$SRC/english/cards-build/check-keys.js" "$SRC/english/hk-dcards-data.js" "$SRC/english/cards-build/keys-baseline.txt"; then
  echo "BUILD REFUSED: HK_DCARDS فقد كروت — شوف الأسماء فوق"; exit 5
fi

# حارس القالب: كلمات القالب لازم تكون من قاعدة الكارت نفسه (28 كارت كانوا بيعرضوا قاعدة درس تاني)
if ! node "$SRC/english/cards-build/check-formula.js" "$SRC/english/hk-dcards-data.js"; then
  echo "BUILD REFUSED: قالب كارت مش من قاعدته — شوف الأسماء فوق"; exit 6
fi

mkdir -p "$WORK/www"
rm -rf "$WORK/www"; mkdir -p "$WORK/www"
# نسخ الملفات المستخدمة بس: بنستثني نسخ قديمة/مكررة بتضخم الحزمة وبتلخبط أي مقارنة
# ملاحظة: ممنوع تستثني بنمط عام زي app.v[0-9]*.* — ده شال app.v5.js وapp.v7.css
# اللي التطبيق بيعتمد عليهم فعلاً وكسر 1.0.8. الاستثناءات هنا بأسماء صريحة بس.
EXCLUDES=(--exclude "audio/" --exclude "out/" --exclude "app (2).*" --exclude "app (3).*" \
  --exclude "app.v3.*" --exclude "app.v4.*" --exclude "app.v6.*" --exclude "app.v7.js" \
  --exclude "app.v8.*" --exclude "app.v9.*" --exclude "app.v10*" --exclude "app.v11.*" \
  --exclude "app.css" --exclude "app.js" --exclude "app.v5.css" \
  --exclude "index (*.html" --exclude "index-*.html" --exclude "index.v*.html" \
  --exclude "sw54.js" --exclude "sw-upload*.js" --exclude "sw (*).js" \
  --exclude "stories (4).js" --exclude "shots/*(3).png" --exclude "shots/*(2).png" \
  --exclude "model*.html" --exclude "perf-test.html" --exclude "script-cat.html" --exclude "*.patch")
if command -v rsync >/dev/null 2>&1; then rsync -a "${EXCLUDES[@]}" "$SRC/english/" "$WORK/www/"; else cp -r "$SRC/english/." "$WORK/www/"; rm -rf "$WORK/www/audio"; fi
cd "$WORK"
[ -d node_modules/@capacitor ] || npm i --no-audit --no-fund @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6
# @capacitor/app + @capacitor/browser: محتاجينهم لتسجيل الدخول بجوجل جوه الـAPK
# (متصفح النظام + deep link رجوع). الباكدجين بيتثبتوا من غير ما يغيّروا نسخة core.
[ -d node_modules/@capacitor/app ] || npm i --no-audit --no-fund @capacitor/app@6
[ -d node_modules/@capacitor/browser ] || npm i --no-audit --no-fund @capacitor/browser@6
printf '{"appId":"%s","appName":"Hekayat","webDir":"www","server":{"androidScheme":"https"}}\n' "$APPID" > capacitor.config.json
[ -d android ] || npx cap add android
npx cap sync android
# دخول جوجل جوه التطبيق: متصفح النظام + رجوع بـdeep link (جوجل بترفض OAuth جوه WebView)
# deep link لدخول جوجل: لازم intent-filter على scheme التطبيق، وإلا المتصفح بيفتح
# التطبيق من غير ما يقدر يرجّع التوكن. بيتحط بعد cap add/sync لأنهم بيعيدوا كتابة المانيفست.
python3 - "$WORK/android/app/src/main/AndroidManifest.xml" "$APPID" <<'HKMAN'
import io,sys
p,appid=sys.argv[1],sys.argv[2]
s=io.open(p,encoding='utf-8').read()
if appid in s and 'auth-callback' in s:
    print("manifest: deep link already present")
    raise SystemExit
filt=('            <intent-filter>\n'
      '                <action android:name="android.intent.action.VIEW" />\n'
      '                <category android:name="android.intent.category.DEFAULT" />\n'
      '                <category android:name="android.intent.category.BROWSABLE" />\n'
      '                <data android:scheme="%s" android:host="auth-callback" />\n' % appid
      + '            </intent-filter>\n'
      + '        </activity>')
if '        </activity>' not in s:
    raise SystemExit("manifest: مفيش </activity> — وقف البناء")
s=s.replace('        </activity>', filt, 1)
io.open(p,'w',encoding='utf-8').write(s)
print("manifest: deep link intent-filter added for", appid)
HKMAN

# أيقونة وشاشة البداية: npx cap add android بيرجّع أيقونة Capacitor الافتراضية كل مرة،
# فالباك بيتحط بعد الـsync ودايمًا قبل الـgradle — وإلا الـAPK بيطلع بأيقونة غلط.
python3 "$SRC/apk/iconpack/apply-iconpack.py" android/app/src/main/res
# رقم النسخة جوه أندرويد بيتبع نفس البصمة (مش بيتعدل بالإيد)
python3 - "$WORK/android/app/build.gradle" "$BVER" "$BCODE" <<'PYVER'
import io,sys,re
p,ver,code=sys.argv[1],sys.argv[2],sys.argv[3]
s=io.open(p,encoding='utf-8').read()
s=re.sub(r'versionCode\s+\d+', 'versionCode %s' % code, s, count=1)
s=re.sub(r'versionName\s+"[^"]*"', 'versionName "%s"' % ver, s, count=1)
io.open(p,'w',encoding='utf-8').write(s)
print("gradle: versionName", ver, "versionCode", code)
PYVER
python3 "$SRC/apk/verify-package.py" "$SRC/english/index.html" "$WORK/android/app/src/main/assets/public" || { echo "BUILD REFUSED: ملفات ناقصة في الحزمة"; exit 3; }

# صوت: WebView الأندرويد بيمنع التشغيل التلقائي افتراضيًا وبيطلع «الصوت مش مدعوم».
# بنسمح بالتشغيل بعد أول لمسة من المستخدم.
MA="android/app/src/main/java/com/basata/hakayat2/MainActivity.java"
if [ -f "$MA" ] && ! grep -q mediaPlaybackRequiresUserGesture "$MA"; then
python3 - "$MA" <<'HKPATCH'
import io,sys
p=sys.argv[1]
s=io.open(p,encoding='utf-8').read()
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

# صفحة التحميل لازم تشاور على نفس البيلد ده (كانت بتشاور على 1.0.2 من 5 إصدارات)
VER=$(grep -o 'versionName "[^"]*"' "$WORK/android/app/build.gradle" | head -1 | sed 's/versionName "//;s/"//')
CODE=$(grep -o 'versionCode [0-9]*' "$WORK/android/app/build.gradle" | head -1 | awk '{print $2}')
SIZE=$(stat -c%s "$WORK/android/app/build/outputs/apk/release/app-release.apk")
python3 - "$SRC/get/index.html" "$VER" "$CODE" "$SIZE" <<'PYPAGE'
import io,sys,re
p,ver,code,size=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4])
s=io.open(p,encoding='utf-8').read()
url="https://github.com/ilm-bebasata/ilm-bebasata.github.io/releases/download/app-hakayat-v%s/hakayat-%s.apk" % (ver,ver)
s=re.sub(r'href="https://github.com/ilm-bebasata/ilm-bebasata.github.io/releases/[^"]*\.apk"', 'href="%s"' % url, s)
mb="%.1f" % (size/1048576.0)
s=re.sub(r'(<span[^>]*id="apkVer"[^>]*>)[^<]*(</span>)', r'\g<1>%s · build %s · %s MB\g<2>' % (ver,code,mb), s)
io.open(p,'w',encoding='utf-8').write(s)
print("get page ->", url, mb, "MB")
PYPAGE

echo "APK: $WORK/android/app/build/outputs/apk/release/app-release.apk"
