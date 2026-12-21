
export const ampliacion2 = () => {
    //seleccionar la caja y el contenedor
    const cajaAzul = document.querySelector("#caja2a");
    const cajaRoja = document.querySelector("#caja2b");
    const cajaVerde = document.querySelector("#caja2c");
    const contenedor = document.querySelector("#destino2");

 //establecer el draggable a las cajas
   const cajas=document.querySelectorAll("#ampliacion2 .caja");
   
   [...cajas].forEach(caja=>{
    caja.draggable=true;
    caja.addEventListener("dragstart", (e)=>{
            e.dataTransfer.setData("text/plain", caja.id);
    })
   })

  establecerEventos(contenedor)
   

}
const establecerEventos = (contenedor) => {
    contenedor.addEventListener("dragover", (e) => {
        e.preventDefault();
    });
    //al soltar en el contenedor
    contenedor.addEventListener("drop", (e) => {
        e.preventDefault();
        const id = e.dataTransfer.getData("text/plain");
        const cajaNueva = document.querySelector(`#${id}`);
        contenedor.append(cajaNueva);
        cajaNueva.setAttribute("draggable", false); //quitar el draggable
    })

}

