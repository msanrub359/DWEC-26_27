export const ampliacion4Module = (() => {
    const iniciarAmpliacion4 = () => {
        const cajas = document.querySelectorAll("#ampliacion4 .caja");
        const origen = document.querySelector("#origen4");
        const destino = document.querySelector("#destino4");
        const spanContador=document.querySelector("#contador");
        const btnReiniciar =document.querySelector("#reiniciar");
        let cajaArrastrada = null;
        let contador=0;

        cajas.forEach(caja => {
            caja.draggable = true;
            caja.addEventListener("dragstart", e => {
                cajaArrastrada = caja;
                e.dataTransfer.setData("text/plain", caja.id);
            });
            
        });
         destino.addEventListener("dragover", (e)=>e.preventDefault())
        destino.addEventListener("drop", (e)=>{
            e.preventDefault();
            const id = e.dataTransfer.getData("text/plain");
            const caja = document.querySelector(`#${id}`);
            destino.append(caja);
            caja.draggable=false;
            spanContador.textContent=++contador;

        })
        btnReiniciar.addEventListener("click", () => {
            destino.replaceChildren(); //elimina los hijos
            cajas.forEach(caja => {
                origen.append(caja);
                caja.draggable = true;
            });
            contador = 0;
            spanContador.textContent = contador;
        })

        


        // const soltar = (e) => {
        //     e.preventDefault();
        //     const destino=e.target
           
        //     const id = e.dataTransfer.getData("text/plain");
        //     const caja = document.querySelector(`#${id}`);

        //     const colorCaja = ["azul", "roja", "verde"].find(color =>
        //         caja.classList.contains(color)
        //     );
           
        //     if ( !destino.classList.contains(colorCaja)) {
        //         destino.classList.remove("recibiendo", "no-corresponde");
        //         return;
        //     }
        
        //     destino.append(caja);
        //     caja.draggable=false;

        // }

    };

    return { iniciarAmpliacion4};
})();
