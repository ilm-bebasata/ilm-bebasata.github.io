/* بيكتب english/app/loader.js — ملف ثابت الاسم بيعمل import للملف المبنى بالهاش.
   الكود القديم بيحمّل loader.js?v=N بس، والهاش بيتغيّر مع كل بيلد من غير ما نلمسه. */
import fs from "node:fs";
import path from "node:path";
const OUT = path.resolve("../english/app");
const man = JSON.parse(fs.readFileSync(path.join(OUT, ".vite/manifest.json"), "utf8"));
const entry = Object.values(man).find((m) => m.isEntry);
if (!entry) { console.error("no entry in manifest"); process.exit(1); }
const url = "./" + entry.file;
const js = `/* حكايات · React loader — متولّد آليًا، متعدّلش بإيدك */
import("${url}").then(function () {
  /* اختبار الدخان: ?react=1 بيركّب جزيرة React صغيرة فوق التطبيق للتأكد إن المسار شغّال */
  try {
    if (/[?&]react=1/.test(location.search) && window.HKReact) {
      var el = document.createElement("div");
      el.id = "hk-react-smoke";
      document.body.appendChild(el);
      window.HKReact.mount(el, "Smoke", {});
    }
  } catch (e) {}
}).catch(function (e) { try { console.warn("HKReact load failed", e); } catch (_) {} });
`;
fs.writeFileSync(path.join(OUT, "loader.js"), js);
console.log("loader.js ->", url);
