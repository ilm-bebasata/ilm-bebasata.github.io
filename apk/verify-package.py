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

    # ---- بوّابة الصوت: كل id في hk-audio-ids.js لازم mp3 + json جوه الحزمة ----
    # (1.0.9 وكل اللي قبله كانوا بيشحنوا بلا صوت خالص: البيلد كان بيستثني audio/)
    audio_missing = []
    audio_ids = []
    ids_path = os.path.join(english_dir, "hk-audio-ids.js") if english_dir else None
    if ids_path and os.path.exists(ids_path):
        src = open(ids_path, encoding="utf-8").read()
        m = re.search(r"HK_AUDIO_IDS\s*=\s*\[(.*?)\]", src, re.S)
        if m:
            audio_ids = re.findall(r'"([^"]+)"', m.group(1))
        for aid in audio_ids:
            for ext in (".mp3", ".json"):
                rel = os.path.join("audio", "v2", aid + ext)
                if not os.path.exists(os.path.join(assets_dir, rel)):
                    audio_missing.append(rel)
    if not audio_ids:
        print("AUDIO: تعذّر قراءة hk-audio-ids.js — البيلد مرفوض (مش هنشحن بلا فحص صوت)")
        return 1
    print("audio ids: %d · required files: %d · missing: %d"
          % (len(audio_ids), len(audio_ids) * 2, len(audio_missing)))
    for r in audio_missing[:20]:
        print("  MISSING AUDIO:", r)
    return 1 if (missing or audio_missing) else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2]))
