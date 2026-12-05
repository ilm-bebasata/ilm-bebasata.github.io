#!/usr/bin/env python3
"""Weekly link check for https://ilm-bebasata.github.io

Checks that every page of the site loads, that every internal link and asset
on those pages resolves, and that every YouTube video linked from the site is
still playable (via the public oEmbed endpoint, so no API key is needed).

Exits non-zero when anything is broken, so the workflow run turns red.
"""

import os
import re
import sys
import urllib.error
import urllib.request
from urllib.parse import urljoin, urlparse

BASE = "https://ilm-bebasata.github.io"
PAGES = ["/", "/lab/", "/runner/", "/kids/", "/words/", "/print/"]
SITE_HOSTS = {"ilm-bebasata.github.io", "www.ilm-bebasata.github.io"}
UA = "Mozilla/5.0 (compatible; ilm-bebasata-link-check/1.0)"
TIMEOUT = 30

problems = []
checked = set()


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as resp:
            return resp.status, resp.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as exc:
        return exc.code, ""
    except Exception:
        return None, ""


def check(url, where):
    if url in checked:
        return
    checked.add(url)
    status, _ = fetch(url)
    if status is None or status >= 400:
        problems.append("%s: %s -> %s" % (where, url, status if status else "no response"))


for page in PAGES:
    page_url = BASE + page
    status, html = fetch(page_url)
    if status is None or status >= 400:
        problems.append("page %s -> %s" % (page_url, status if status else "no response"))
        continue

    for raw in re.findall(r'(?:href|src)="([^"]+)"', html):
        if raw.startswith(("#", "mailto:", "tel:", "javascript:", "data:")):
            continue
        link = urljoin(page_url, raw)
        host = urlparse(link).netloc.lower()

        if host in SITE_HOSTS:
            check(link, page)
            continue

        if host.endswith("youtube.com") or host in ("youtu.be", "m.youtube.com"):
            match = re.search(r"(?:v=|/shorts/|/embed/|youtu\.be/)([A-Za-z0-9_-]{11})", link)
            if not match:
                continue
            video_id = match.group(1)
            if video_id in checked:
                continue
            checked.add(video_id)
            oembed = (
                "https://www.youtube.com/oembed?format=json&url="
                "https://www.youtube.com/watch?v=" + video_id
            )
            vstatus, _ = fetch(oembed)
            if vstatus != 200:
                problems.append(
                    "%s: YouTube video %s not playable -> %s (%s)"
                    % (page, video_id, vstatus if vstatus else "no response", link)
                )

summary = "Checked %d links across %d pages.\n" % (len(checked), len(PAGES))
if problems:
    summary += "\n%d problem(s) found:\n" % len(problems)
    summary += "\n".join("- " + p for p in problems)
else:
    summary += "\nAll links OK."

print(summary)
step_summary = os.environ.get("GITHUB_STEP_SUMMARY")
if step_summary:
    with open(step_summary, "a", encoding="utf-8") as handle:
        handle.write(summary + "\n")

sys.exit(1 if problems else 0)
