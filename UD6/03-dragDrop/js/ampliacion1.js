
export const ampliacion1=()=>{
    //seleccionar la caja y el contenedor
    const caja =document.querySelector("#caja1");
    const contenedor1 =document.querySelector("#destino1a");
    const contenedor2 =document.querySelector("#destino1b");

    //establecer true a draggable en la caja
    //caja.draggable =true; 
    caja.setAttribute("draggable", true);

    //guardar una referencia del objeto arrastrado
    caja.addEventListener("dragstart", (e)=>{
        e.dataTransfer.setData("text/plain", caja.id);
    })
    establecerEventos(contenedor1);
    establecerEventos(contenedor2);
    
}
const establecerEventos=(contenedor)=>{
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
