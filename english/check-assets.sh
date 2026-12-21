#!/bin/sh
# يفك index.html ويجيب كل src/href ويشوف كل ملف على اللايف — لازم كلهم 200 قبل النشر
BASE="https://ilm-bebasata.github.io/english/"
fail=0
for f in $(grep -oE '(src|href)="[^"]+"' index.html | sed -E 's/.*="//;s/"//' | grep -vE '^(https?:|data:|#)' | sort -u); do
  code=$(curl -s -o /dev/null -w '%{http_code}' "$BASE$f")
  echo "$code  $f"
  [ "$code" = "200" ] || fail=1
done
for f in peeps/nour-happy.svg peeps/nour-cheer.svg peeps/nour-sad.svg; do :; done
[ $fail -eq 0 ] && echo "ALL OK" || echo "MISSING FILES — DO NOT PUBLISH"
