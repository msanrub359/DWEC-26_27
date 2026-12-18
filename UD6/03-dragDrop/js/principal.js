export const principalModule = (() => {
    const iniciarPrincipal = () => {
        const caja = document.querySelector("#caja0");
        const destino = document.querySelector("#destino0");

        caja.draggable = true;
        caja.addEventListener("dragstart", e => {
            e.dataTransfer.setData("text/plain", caja.id);
        });

        destino.addEventListener("dragover", e => {
            e.preventDefault();
        });

        destino.addEventListener("drop", e => {
            e.preventDefault();
            destino.append(caja);
        });
    };

    return { iniciarPrincipal };
})();
