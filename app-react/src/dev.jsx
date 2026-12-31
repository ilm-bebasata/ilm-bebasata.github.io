import { mount } from "./boot.jsx";
import { register } from "./boot.jsx";
register("Smoke", () => import("./Smoke.jsx"));
mount(document.getElementById("hk-react-root"), "Smoke", {});
