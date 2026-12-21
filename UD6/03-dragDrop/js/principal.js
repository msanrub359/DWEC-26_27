export const principal=()=>{
    //seleccionar la caja y el contenedor
    const caja =document.querySelector("#caja0");
    const contenedor =document.querySelector("#destino0");

    //establecer true a draggable en la caja
    //caja.draggable =true; 
    caja.setAttribute("draggable", true);

    //guardar una referencia del objeto arrastrado
    caja.addEventListener("dragstart", (e)=>{
        e.dataTransfer.setData("text/plain", caja.id);
    })

    contenedor.addEventListener("dragover", (e)=>{
        e.preventDefault();
    });
    //al soltar en el contenedor
    contenedor.addEventListener("drop", (e)=>{
        e.preventDefault();
        const id=e.dataTransfer.getData("text/plain");
        const cajaNueva=document.querySelector(`#${id}`);
        contenedor.append(cajaNueva);
    })
}
