#!/usr/bin/env python3
"""Restore ONLY the lesson block (grammar / synonyms / ex, quiz emptied) on stories
listed in a restore json. Story text, gloss, key, teaser and meta are never touched.
Usage: python3 tools/lesson-restore.py english restore.json
"""
import json, sys, os

def load(path, marker):
    s = open(path, encoding="utf-8").read()
    k = s.index(marker)
    i = s.index("[", s.index("]=", k) + 2)
    j = s.rindex("]")
    return s, i, j, json.loads(s[i:j+1])

def main(eng, plan_path):
    plan = json.load(open(plan_path, encoding="utf-8"))
    by = {p["id"]: p for p in plan}
    done = 0
    for lvl in sorted({p["level"] for p in plan}):
        p = os.path.join(eng, "stories-text-%s.js" % lvl)
        s, i, j, arr = load(p, 'HK_STORY_TEXT["%s"]=' % lvl)
        for st in arr:
            src = by.get(st["id"])
            if not src:
                continue
            les = dict(src.get("lesson") or {})
            les["grammar"] = les.get("grammar") or []
            les["synonyms"] = les.get("synonyms") or {}
            les["ex"] = les.get("ex") or []
            les["quiz"] = []
            st["lesson"] = les
            done += 1
        open(p, "w", encoding="utf-8").write(s[:i] + json.dumps(arr, ensure_ascii=False, separators=(",", ":")) + s[j+1:])
    print("lessons restored:", done)
    return 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2]))
