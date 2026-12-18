export const ampliacion1Module = (() => {
    const iniciarAmpliacion1 = () => {
        const caja = document.querySelector("#caja1");
        const destino1 = document.querySelector("#destino1a");
        const destino2 = document.querySelector("#destino1b");
        caja.draggable = true;

        caja.addEventListener("dragstart", e => {
            e.dataTransfer.setData("text/plain", caja.id);
        });

        destino1.addEventListener("dragover", e => {
            e.preventDefault();
        });
        destino1.addEventListener("drop", e => {
            e.preventDefault();
            destino1.append(caja);
        });

        destino2.addEventListener("dragover", e => {
            e.preventDefault();
        });
        destino2.addEventListener("drop", e => {
            e.preventDefault();
            const id = e.dataTransfer.getData("text/plain");
            if (id === caja.id) {
                destino2.append(caja);
            }
        });
    };

    return { iniciarAmpliacion1 };
})();
