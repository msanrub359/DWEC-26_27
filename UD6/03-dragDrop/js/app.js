import { principalModule } from "./principal.js";
import { ampliacion1Module } from "./ampliacion1.js";
import { ampliacion2Module } from "./ampliacion2.js";
import { ampliacion3Module } from "./ampliacion3.js";
import { ampliacion4Module } from "./ampliacion4.js";
const appDragDrop = (() => {
    const init = () => {
        document.addEventListener("DOMContentLoaded", () => {
            principalModule.iniciarPrincipal();
            ampliacion1Module.iniciarAmpliacion1();
            ampliacion2Module.iniciarAmpliacion2();
            ampliacion3Module.iniciarAmpliacion3();
            ampliacion4Module.iniciarAmpliacion4();
        });
    };

    return { init };
})();

appDragDrop.init();
