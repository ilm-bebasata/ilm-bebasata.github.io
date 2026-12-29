#!/usr/bin/env python3
"""verify-package.py — بوّابة إصدار: كل ملف محلي بيطلبه index.html لازم يكون جوه الحزمة.

الاستخدام: python3 verify-package.py <index.html> <assets/public dir>
بيخرج بـ 1 لو فيه أي ملف ناقص (والبيلد بيترفض).
"""
import os
import re
import sys
from urllib.parse import unquote

def main(index_path, assets_dir, english_dir=None):
    html = open(index_path, encoding="utf-8").read()
    refs = set()
    for m in re.finditer(r'(?:src|href)\s*=\s*"([^"]+)"', html):
        u = m.group(1).split("?")[0].split("#")[0]
        if not u or u.startswith(("http:", "https:", "//", "data:", "mailto:", "tel:", "#", "../")):
            continue
        if u.endswith("/"):          # لينكات لصفحات الموقع مش أصول جوه الحزمة
            continue
        refs.add(unquote(u.lstrip("./")))
    missing = sorted(r for r in refs if not os.path.exists(os.path.join(assets_dir, r)))
    total = len(refs)
    files = sum(len(f) for _, _, f in os.walk(assets_dir))
    print("refs in index.html: %d · files in package: %d · missing: %d" % (total, files, len(missing)))
    for r in missing:
        print("  MISSING:", r)

    return 1 if missing else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2]))
