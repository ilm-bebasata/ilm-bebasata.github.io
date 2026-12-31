/* ============================================================================
   نقطة الدخول الوحيدة للـReact جوّه تطبيق حكايات.
   بتتنادى من الكود القديم بس: HKReact.mount('screen-id', ComponentName)
   وبتفك نفسها لما الشاشة تقفل. مفيش أي حاجة بتتركّب لوحدها على الصفحة.
   ========================================================================== */
import React from "react";
import { createRoot } from "react-dom/client";

const REG = {};           /* اسم المكوّن → import() (lazy) */
const roots = new Map();  /* العنصر → root */

export function register(name, loader) { REG[name] = loader; }

export async function mount(el, name, props) {
  if (!el || !REG[name]) { return false; }
  unmount(el);
  const mod = await REG[name]();
  const Comp = mod.default;
  const root = createRoot(el);
  roots.set(el, root);
  root.render(<Comp {...(props || {})} />);
  el.setAttribute("data-hk-react", name);
  return true;
}

export function unmount(el) {
  const r = roots.get(el);
  if (r) { try { r.unmount(); } catch (e) {} roots.delete(el); }
  if (el) { el.removeAttribute("data-hk-react"); }
  return !!r;
}

export function mounted(el) { return roots.has(el); }

/* واجهة واحدة للكود القديم */
window.HKReact = Object.assign(window.HKReact || {}, { mount, unmount, mounted, register, version: 1 });
