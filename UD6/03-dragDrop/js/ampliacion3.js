
let cajaArrastrada = null;
export const ampliacion3 = () => {
    const cajas = document.querySelectorAll("#ampliacion3 .caja");
    const destinos = document.querySelectorAll("#ampliacion3 .destino");


    cajas.forEach(caja => {
        caja.draggable = true;
        caja.addEventListener("dragstart", e => {
            cajaArrastrada = caja;
            e.dataTransfer.setData("text/plain", caja.id);
        });

    });

    destinos.forEach(destino => {
        destino.addEventListener("dragover", e => e.preventDefault());
       
        destino.addEventListener("dragenter", () => dragEntrada(destino));
        destino.addEventListener("dragleave", e => {
            destino.classList.remove("recibiendo", "no-corresponde");
        });
        destino.addEventListener("drop", (e) => soltar(e))

    });



};
const dragEntrada = (destino) => {
    //averiguar el color de la caja que se está arrastrando
    const colorCaja = ["azul", "roja", "verde"].find(color =>
        cajaArrastrada.classList.contains(color)
    );

    if (destino.classList.contains(colorCaja)) {
        destino.classList.add("recibiendo");
    } else {
        destino.classList.add("no-corresponde");
    }

};

const soltar = (e) => {
    e.preventDefault();
    const destino = e.target

    const id = e.dataTransfer.getData("text/plain");
    const caja = document.querySelector(`#${id}`);

    const colorCaja = ["azul", "roja", "verde"].find(color =>
        caja.classList.contains(color)
    );
    destino.classList.remove("recibiendo", "no-corresponde");
    if (!destino.classList.contains(colorCaja)) return

    destino.append(caja);

    caja.setAttribute("draggable", false);
}

