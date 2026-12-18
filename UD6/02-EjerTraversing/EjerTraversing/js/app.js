"use strict";

const GaleriaMusical = (() => {

    let galeria, statusPanel, capaHeader;
    /**
     * @description Inicializa la aplicación
     */
    const init = () => {
        document.addEventListener('DOMContentLoaded', () => {
            //establecer objetos

            galeria = document.querySelectorAll('.gallery');
            statusPanel = document.querySelector('#statusMessages');
            capaHeader = document.querySelector('header'); //capa header  
            //
            crearBoton();
            const btnGener = document.querySelectorAll(".btn-gener");
            const btnNext = document.querySelectorAll(".btn-next");
            const btnPrev = document.querySelectorAll(".btn-prev");
            const btnArtist =document.querySelectorAll(".btn-artist");
            const btnContar =document.querySelectorAll(".btn-contar");
            //TODO añadir eventos a los botones de cada álbum
            btnGener.forEach(boton =>{
               boton.addEventListener('click', (e)=>mostrarMismoGenero(e.target))
            });
             btnNext.forEach(boton =>{
               boton.addEventListener('click', (e)=>mostrarSiguiente(e.target))
            });
            btnPrev.forEach(boton =>{
               boton.addEventListener('click', (e)=>mostrarAnterior(e.target))
            });
            btnArtist.forEach(boton =>{
               boton.addEventListener('click', (e)=>mostrarInfoArtista(e.target))
            });
             btnContar.forEach(boton =>{
               boton.addEventListener('click', (e)=>contarCanciones(e.target))
            });
        })
    }
    /**
     * @description Muestra los álbumes del mismo género que el álbum seleccionado
     * @param {Element} boton contine el botón que se realiza el click
     */
    const mostrarMismoGenero = (boton) => {
        
        let contador=0;
        const albumActual =boton.parentElement.parentElement;
        const generoAlbum =albumActual.getAttribute('data-genre');
        console.log(generoAlbum);
        const albums =[...galeria[0].children]; //convertir a array para utilizar foreach
        albums.forEach(album=>{
            album.classList.remove(`highlight`); //quitar la clase
            const compararGener =album.getAttribute("data-genre");
            if (generoAlbum ===compararGener){
                album.classList.add(`highlight`);
                contador++;
            }
        })
        mostrarMensaje(`Encontrados ${contador} álbumes de género ${generoAlbum}`)
    }
    /**
     * @description Muestra el álbum anterior al que se le ha hecho click
     * @param {Element} boton contiene el botón que se realiza el click
     */
    const mostrarAnterior = (boton) => {

        const albumActual =boton.parentElement.parentElement
       const albumAnterior = boton.parentElement.parentElement.previousElementSibling;
       //quitar la clase highlight al album actual
       borrarClase();
      
       if (albumAnterior){
        albumAnterior.classList.add('highlight');
        const nomAlbum= albumAnterior.children[1].children[0].textContent;
        mostrarMensaje(`Álbum anterior: ${nomAlbum}`)
       }else{
        mostrarMensaje('No hay álbum anterior');
       }

    }
    /**
     * @description Muestra el álbum siguiente al que se le ha hecho click
     * @param {Element} boton contiene el botón que se realiza el click
     */
    const mostrarSiguiente = (boton) => {
       const albumActual =boton.parentElement.parentElement
       const albumNext = boton.parentElement.parentElement.nextElementSibling;
       //quitar la clase highlight al album actual
       borrarClase();
      
       if (albumNext){
        albumNext.classList.add('highlight');
        const nomAlbum= albumNext.children[1].children[0].textContent;
        mostrarMensaje(`Álbum siguiente: ${nomAlbum}`)
       }else{
        mostrarMensaje('No hay álbum siguiente');
       }

        
    }

    const borrarClase=()=>{
        const albums =[...galeria[0].children]; 
        albums.forEach(album=>album.classList.remove(`highlight`)); //quitar la clase
    }
    /**
     * @description Muestra el nombre del artista y el año de publicación del álbum
     * @param {Element} boton // contiene el botón que se realiza el click
     */
    const mostrarInfoArtista = (boton) => {
        const hijosAlbumInfo=boton.parentElement.children;
        const nombreArtista =hijosAlbumInfo[1].textContent;
        const yearArtista=hijosAlbumInfo[2].textContent; //nombreArtista.nextElementSibling
        mostrarMensaje(`Artista: ${nombreArtista} - Año publicación: ${yearArtista}`)
    }   

    /**
    * @description Cuenta y muestra el número de canciones del álbum
    * @param {Element} boton // contiene el botón que se realiza el click
    */
    const contarCanciones = (boton) => {
        const hijosAlbumInfo =boton.parentElement.children; //hijos de infor
        const numCanciones=hijosAlbumInfo[4].children.length;
        const nombreAlbum = hijosAlbumInfo[0].textContent; //nombre del álbum
        mostrarMensaje(`Álbum ${nombreAlbum} tiene ${numCanciones} canciones`)
    }

    /**
    * @description Crea el botón para mostrar el primer y último álbum
    * 
    */
    const crearBoton = () => {

        const boton = document.createElement("button");
        boton.classList.add("btnFirstLast");
        boton.textContent = 'Mostrar: Primer y Último álbum';
        boton.addEventListener("click", mostrarPrimeroYUltimo);
        capaHeader.append(boton);


    }

    const mostrarPrimeroYUltimo = () => {
        //TODO completar función

        const primero = galeria[0].firstElementChild;  //galeria[0].children[0];
        const ultimo = galeria[0].lastElementChild; //children[galeria[0].children.length-1]
        console.log(primero);
        console.log(ultimo);
        mostrarMensaje(`Primer álbum:${primero.children[1].children[0].textContent} - Último álbum:${ultimo.children[1].children[0].textContent} `)

    }
    const mostrarMensaje = (mensaje) => {
        const capa = document.createElement('div');
        capa.classList.add("status-message");
        capa.textContent = mensaje;
        statusPanel.append(capa);
        

        //Mantener solo los últimos 5 mensajes
        const mensajes = document.querySelectorAll(".status-message");
        if (mensajes.length>5){
            mensajes[0].remove();
        }
    }
    return { init };
})();

GaleriaMusical.init();