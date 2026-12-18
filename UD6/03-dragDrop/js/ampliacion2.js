export const ampliacion2Module = (() => {
    const iniciarAmpliacion2 = () => {
        const cajaAzul = document.querySelector("#caja2a");
        const cajaRoja = document.querySelector("#caja2b");
        const cajaVerde = document.querySelector("#caja2c");
        const destino = document.querySelector("#destino2");

        cajaAzul.draggable = true;
        cajaRoja.draggable = true;
        cajaVerde.draggable = true;

        document.querySelectorAll("#ampliacion2 .caja").forEach(caja => {
            caja.addEventListener("dragstart", e => {
                e.dataTransfer.setData("text/plain", caja.id);
            });
        });

        destino.addEventListener("dragover", e => {
            e.preventDefault();
        });
        destino.addEventListener("drop", e => {
            e.preventDefault();
            const id = e.dataTransfer.getData("text/plain");
            const caja = document.getElementById(id);
            if (caja) {
                destino.append(caja);
                caja.draggable=false;
            }
        });
    };

    return { iniciarAmpliacion2 };
})();
