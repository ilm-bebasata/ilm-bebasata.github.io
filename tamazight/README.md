# تيفيناغ — تطبيق تعلّم الأمازيغية (تيفيناغ)

تطبيق ويب + أندرويد لتعلّم الأمازيغية المعيارية (zgh) بالنطق المغربي، بواجهة عربية.
المنهج A1/A2: 24 وحدة، 130 درس، 1165 عنصر، 291 كلمة في القاموس، 184 تسجيل صوتي.

- الموقع: https://ilm-bebasata.github.io/tamazight/
- الريبو: https://github.com/ilm-bebasata/ilm-bebasata.github.io (مجلد `tamazight/`)

## 1. إزاي تفتح التطبيق

التطبيق ملفات ثابتة، مفيش سيرفر ولا قاعدة بيانات. أي استضافة ثابتة تنفع.

محليًا:

```bash
cd tamazight
python3 -m http.server 8080
# افتح http://localhost:8080
```

> لازم تفتحه من سيرفر مش بالدبل كليك على `index.html`، لأن الـ service worker
> والملفات المحلية مش بيشتغلوا من `file://`.

على GitHub Pages: ارفع المجلد زي ما هو، وخلاص.

## 2. بنية الملفات

```
index.html        كل الشاشات (مسار · درس · دوريات · مهام · قاموس · ملفي)
app.css           التصميم (ثيم غامق، RTL، كل شاشة في شاشة واحدة)
app.js            المنطق: الدروس، القلوب، القاموس، الاختبارات، الحفظ المحلي
data.js           المنهج كله (المحتوى) — ده الملف اللي بتعدّل فيه
sw.js             service worker (يشتغل أوفلاين)
manifest.json     بيانات التطبيق (اسم، أيقونات، ألوان)
assets/           أيقونات، صور، خط Cairo
audio/            التسجيلات الصوتية (mp3)
```

## 3. إزاي تعدّل المحتوى

كل المحتوى في `data.js`، على الشكل ده:

```js
window.CURRICULUM = {
  levels: [
    { id: "a1", cefr: "A1", units: [
      { titleAr: "تحياتي الأولى", lessons: [
        { id: "a1u1l1", titleAr: "الدرس الأول", items: [ /* التمارين */ ] }
      ]}
    ]}
  ],
  audioMap: { "w007.mp3": "w007.mp3" },
  meta: { source: "curriculum_v20" }
};
```

أنواع التمارين (`exercise`):

| النوع | الشكل |
|---|---|
| `show` | بطاقة تعليم: الكلمة بالتيفيناغ + اللاتيني + المعنى + صوت |
| `read` | جملة للقراءة، مش بتتحسب في النتيجة |
| `choice` | اختيار من متعدد (لو `rev: true` بيبقى «إيه معنى الكلمة دي؟») |
| `listen` | اسمع واختار المعنى |
| `match` | وصّل كل كلمة بمعناها (`pairs`) |
| `order` | رتّب الحروف لتكوين الكلمة |
| `write` | اكتب الكلمة (لاتيني) أو ارسم الحرف (canvas) |

الصوت: حط الملف في `audio/` وضيفه في `audioMap`، وبعدين حط اسمه في
`audioUrl` بتاع العنصر.

**لو ضفت ملف صوت جديد:** ضيفه كمان في قائمة `SHELL` في أول `sw.js`، عشان
يتحمّل مع التطبيق ويشتغل أوفلاين من أول مرة.

**بعد أي تعديل محتوى:** غيّر رقم النسخة في آخر `index.html`
(`app.js?v=N` · `app.css?v=N` · `sw.js?v=N`) وغيّر اسم الكاش في أول `sw.js`
(`tifinagh-vN`)، وإلا المتصفح هيفضل يشتغل النسخة القديمة من الكاش.

## 4. أوفلاين (لمحمد)

افتح التطبيق مرة واحدة وأنت على النت (بيحمّل نفسه والصوت كله في الخلفية)، وبعد كده
شغّل وضع الطيران وافتح التطبيق: الدروس والقاموس والصوت بيشتغلوا عادي بدون أي نت.

## 5. إزاي تبني APK

المشروع غلاف Capacitor حوالين نفس ملفات الموقع.

```bash
npm i -D @capacitor/cli @capacitor/core @capacitor/android
npx cap init "تيفيناغ" com.example.tifinagh --web-dir=www
npx cap add android
```

بعدها كل بناء:

```bash
rm -rf www && mkdir www && cp -r tamazight/. www/
npx cap sync android
# غيّر versionCode و versionName في android/app/build.gradle
cd android
JAVA_HOME=/path/to/jdk-17 ANDROID_HOME=/path/to/android-sdk \
  PATH=$JAVA_HOME/bin:$PATH ./gradlew --no-daemon assembleRelease
```

الملف الناتج: `android/app/build/outputs/apk/release/app-release.apk`

> التوقيع: الـ APK المرفق موقّع بمفتاح التطوير (debug keystore) عشان يتثبت
> على الموبايل للتجربة. للنشر على Google Play لازم مفتاح إصدار خاص.

## 6. الترخيص

الكود تحت MIT (شوف `LICENSE`). المحتوى التعليمي والصوت لكل مصدر ترخيصه،
والاعتمادات الكاملة في `CREDITS.md`.

التطبيق مجاني بالكامل: مفيش إعلانات، مفيش اشتراك، مفيش مشتريات، ومفيش أي
تتبّع — كل التقدم بيتحفظ على الجهاز نفسه (localStorage).
