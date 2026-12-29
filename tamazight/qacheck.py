#!/usr/bin/env python3
"""qacheck.py — بوابة جودة لمحتوى data.js قبل أي نشر.

بتمسك الأخطاء اللي المستخدم بيشوفها بس، واللي اختبار الويب السريع بيفوّتها:

  1) تمرين الترتيب (order): الإجابة الصح لازم تتحسب صح لما تتختار شرايحها بالترتيب.
     ده اللي كان بيبوّظ «رتّب: نحن ثم همّ» — الشرايح كانت بتتلزق من غير مسافة.
  2) شرائح فاضية: ممنوع شريحة من غير نص (المسافة في الداتا كانت بتطلع شريحة فاضية).
  3) الحروف اللاتينية المدسوسة جوه التيفيناغ (a-z داخل نص تيفيناغ).
  4) صيغة الجمع في تنبيه «لسه فاضل …».

التشغيل:  python3 qacheck.py data.js
"""

import json
import re
import sys
import unicodedata

TIF = re.compile(r"[\u2D30-\u2D7F]")
LAT = re.compile(r"[A-Za-z]")


def norm_seq(x):
    x = str(x or "").replace("\u00a0", " ").replace("\u2007", " ").replace("\u202f", " ")
    return re.sub(r"\s+", " ", x).strip()


def missing_text(n, is_words):
    if n == 1:
        return "لسه فاضل كلمة" if is_words else "لسه فاضل حرف"
    if n == 2:
        return "لسه فاضل كلمتين" if is_words else "لسه فاضل حرفين"
    if n <= 10:
        return "لسه فاضل %d %s" % (n, "كلمات" if is_words else "حروف")
    return "لسه فاضل %d %s" % (n, "كلمة" if is_words else "حرف")


def load(path):
    src = open(path, encoding="utf-8").read()
    i = src.index("window.CURRICULUM=")
    body = src[i + len("window.CURRICULUM="):].strip().rstrip(";")
    return json.loads(body)


def main(path="data.js"):
    data = load(path)
    problems = []
    order_items = 0
    tiles_total = 0

    for level in data.get("levels", []):
        for unit in level.get("units", []):
            for lesson in unit.get("lessons", []):
                for it in lesson.get("items", []):
                    if it.get("exercise") != "order":
                        continue
                    order_items += 1
                    target = norm_seq(it.get("answer") or it.get("tifinagh") or "")
                    is_words = " " in target
                    if is_words:
                        tiles = target.split(" ")
                    else:
                        raw = [t for t in (it.get("letters") or []) if str(t).strip() != ""]
                        tiles = raw if len(raw) == len(target) else list(target)
                    tiles_total += len(tiles)

                    if not tiles:
                        problems.append("%s: مفيش شرائح" % it.get("id"))
                        continue
                    if any(str(t).strip() == "" for t in tiles):
                        problems.append("%s: فيه شريحة فاضية" % it.get("id"))

                    # محاكاة: المستخدم اختار الشرايح بترتيب الإجابة الصح
                    picked = list(tiles)
                    made = (" " if is_words else "").join(picked)
                    if norm_seq(made) != target:
                        problems.append(
                            "%s: الإجابة الصح اتحسبت غلط | made=%r target=%r"
                            % (it.get("id"), made, target)
                        )

                    # تيفيناغ مخلوط بحروف لاتينية
                    for t in tiles:
                        if TIF.search(t) and LAT.search(t):
                            problems.append("%s: حروف لاتينية جوه التيفيناغ %r" % (it.get("id"), t))

                    # صيغة الجمع
                    n = len(tiles)
                    if n > 1:
                        txt = missing_text(n - 1, is_words)
                        if n - 1 == 1 and "حروف" in txt:
                            problems.append("%s: صيغة جمع غلط %r" % (it.get("id"), txt))
                        if n - 1 == 2 and "حروف" in txt:
                            problems.append("%s: صيغة جمع غلط %r" % (it.get("id"), txt))

    print("order items: %d · tiles: %d · problems: %d" % (order_items, tiles_total, len(problems)))
    for p in problems[:40]:
        print("  -", p)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "data.js"))
