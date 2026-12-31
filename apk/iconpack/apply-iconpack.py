#!/usr/bin/env python3
"""apply-iconpack.py — يحط أيقونات وشاشة بداية حكايات في مشروع أندرويد (Capacitor).

الاستخدام:  python3 apply-iconpack.py <path-to>/android/app/src/main/res
بياخد مجلد res/ اللي جنبه ويحطه فوق res/ بتاع المشروع، ويظبط لون خلفية
الأيقونة التكيفية وشاشة البداية في styles/colors.
"""
import io, os, re, shutil, sys

RES_SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'res')
BG = '#FF0B161A'          # نفس لون خلفية اللوجو

def main(res_dst):
    if not os.path.isdir(res_dst):
        sys.exit('مش لاقي مجلد res: ' + res_dst)
    n = 0
    for root, _, files in os.walk(RES_SRC):
        rel = os.path.relpath(root, RES_SRC)
        out = os.path.join(res_dst, rel)
        os.makedirs(out, exist_ok=True)
        for f in files:
            shutil.copyfile(os.path.join(root, f), os.path.join(out, f))
            n += 1
    print('copied %d files into %s' % (n, res_dst))

    # لون خلفية الأيقونة التكيفية (كان أبيض).
    # Capacitor 6 بيحطّه في values/ic_launcher_background.xml مش colors.xml —
    # بنعدّل الملف اللي فيه اللون فعلًا، وبنعمل colors.xml لو مفيش أي واحد فيهم.
    cand = [os.path.join(res_dst, 'values', 'ic_launcher_background.xml'),
            os.path.join(res_dst, 'values', 'colors.xml')]
    p = next((c for c in cand if os.path.isfile(c)), None)
    if p is None:
        p = cand[1]
        io.open(p, 'w', encoding='utf-8').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n</resources>\n')
    s = io.open(p, encoding='utf-8').read()
    if 'ic_launcher_background' in s:
        s = re.sub(r'(<color name="ic_launcher_background">)[^<]*(</color>)', r'\g<1>%s\g<2>' % BG, s)
    else:
        s = s.replace('</resources>', '    <color name="ic_launcher_background">%s</color>\n</resources>' % BG)
    io.open(p, 'w', encoding='utf-8').write(s)
    print('launcher background ->', BG, 'in', os.path.basename(p))

    # شاشة البداية: أندرويد 12+ بيرسمها من الثيم مش من الصورة،
    # والافتراضي في مكتبة core-splashscreen هو أيقونة أندرويد العامة على خلفية فاتحة.
    p = os.path.join(res_dst, 'values', 'styles.xml')
    s = io.open(p, encoding='utf-8').read()
    items = ('\n        <item name="windowSplashScreenBackground">@color/ic_launcher_background</item>'
             '\n        <item name="windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>'
             '\n        <item name="android:windowSplashScreenBackground">@color/ic_launcher_background</item>'
             '\n        <item name="android:windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>')
    m = re.search(r'(<style name="AppTheme\.NoActionBarLaunch"[^>]*>)(.*?)(</style>)', s, re.S)
    if not m:
        sys.exit('مش لاقي AppTheme.NoActionBarLaunch في styles.xml')
    body = m.group(2)
    # شيل أي إعداد شاشة بداية قديم جوه الستايل ده وبعدها ضيف بتوعنا
    body = re.sub(r'\s*<item name="(android:)?windowSplashScreen[^"]*">[^<]*</item>', '', body)
    s = s[:m.start(2)] + body + items + s[m.end(2):]
    io.open(p, 'w', encoding='utf-8').write(s)
    print('splash theme items set')

    print('done')

if __name__ == '__main__':
    main(sys.argv[1])
