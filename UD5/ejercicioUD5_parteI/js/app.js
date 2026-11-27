"use strict"
import { comprobar, obtenerTokenRecaptcha, habilitarSubmit, leerCookies, grabarCookies } from './validacionForm.js'
const appFormJornadas = (() => {
    let form, btnReset, btnEnviar, nombre, yearNac, usuario, radioNivel, estado;

    /**
     * @description Inicializa el módulo cuando el DOM está cargado.
     */
    const init = () => {
        document.addEventListener("DOMContentLoaded", () => {
            leerCookies();
            establecerObjetos();
            establecerEventos();
            establecerExpr(); //establecer expresiones regulares
        })
    }
    /**
     * @description Establecer los objetos que se utilizarán en el script
     */
    const establecerObjetos = () => {
        form = document.querySelector("#registroForm");
        btnReset = document.querySelector(".btn-reset");
        btnEnviar = document.querySelector(".btn-enviar");
        nombre = document.querySelector("#nombre");
        yearNac = document.querySelector("#nacimiento");
        usuario = document.querySelector("#usuario")
        estado = document.querySelector(".estado-envio"); //donde se muestra los datos
        radioNivel= document.querySelectorAll("[name=nivel]")
       
       
    }

    /**
     * @description Establece los eventos principales delformulario de registro
     */

    const establecerEventos = () => {
        // Evento de envío del formulario → llama a la función que gestiona los datos
        form.addEventListener("submit", envioDatos);

        // Evento de botón reset → limpia el formulario
        btnReset.addEventListener("click", resetFormulario);

        // Convierte el nombre a mayúsculas cuando el usuario sale del campo
        nombre.addEventListener("blur", convertirMay);

        // Selecciona todos los inputs de texto con la clase .texto
        const grupoInput = document.querySelectorAll('.texto');

        // A cada input de texto se le añade un evento 'input' para validar en tiempo real
        grupoInput.forEach(objeto => {
            objeto.addEventListener("input", () => {
                comprobar(objeto);       // Comprueba la validez del input
                     
            });
            objeto.addEventListener("blur", () => {
                comprobar(objeto);       // Comprueba la validez del input
                    
            });
        });

        // Validación de los radios de nivel de estudios cuando cambian
        radioNivel.forEach(objeto => {
            objeto.addEventListener("change", () => {
                validarCheckRadios(radioNivel, "nivel", "Debe seleccionar un nivel");
                habilitarSubmit();
            });
        });
    }
    /**
     * @description Establcer las expresiones regulares del año de nacimiento y el usuario
     */
    const establecerExpr = () => {

        // Expresión regular que valida un año de nacimiento entre 1957 y 2006:
        //
        // ^ y $ → indican el inicio y el final de la cadena (debe coincidir todo el valor)
        // 195[7-9] → permite 1957, 1958 o 1959
        // 19[6-9][0-9] → permite cualquier año desde 1960 hasta 1999
        // 200[0-6] → permite los años 2000 a 2006
        // En conjunto: solo acepta valores entre 1957 y 2006
        yearNac.setAttribute("pattern", '^(195[7-9]|19[6-9][0-9]|200[0-6])$');
        yearNac.setAttribute("title", 'Año de nacimiento entre 1957-2006'); //establecer tooltip

        // Expresión regular que valida el formato del nombre de usuario:
        //
        // ^ y $ → el valor completo debe coincidir con el patrón
        // # → obliga a que el primer carácter sea una almohadilla (#)
        // [A-Za-zÑñ] → permite letras mayúsculas, minúsculas y la ñ
        // {4,14} → requiere entre 4 y 14 letras después del #
        // En conjunto: el usuario debe comenzar por # y tener entre 5 y 15 caracteres en total      

        usuario.setAttribute("pattern", '^#[a-zA-ZÑñ]{4,14}$');
        usuario.setAttribute("title", 'El usuario debe comenzar por #, solo letras entre 5 y 15 carac');

    };
    /**
     * @description convierte el contenido en mayúsculas
     */
    const convertirMay = () => {
        nombre.value = nombre.value.toLocaleUpperCase();
    }

    /**
        * @description Valida el número de elementos seleccionados en checkboxes o radios.
        * @param {NodeListOf<HTMLInputElement>} objetos - Lista de inputs a validar.
        * @param {string} error - ID del campo donde mostrar el error.
        * @param {string} texto - Mensaje de error a mostrar.
        */
    const validarCheckRadios = (objetos, error, texto) => {
        const seleccionados = [...objetos].filter(check => check.checked);
        const errorTipo = document.querySelector(`#error${error}`);
        //este condicional solo se realizará si el checkbox de jornadas
        if (error === "jornada") {
            errorTipo.textContent = seleccionados.length >= 1 && seleccionados.length <= 3 ? "" : texto;
        } else {
            errorTipo.textContent = seleccionados.length == 1 ? "" : texto
        }


    }
   

    /**
      * @description Maneja el envío del formulario mostrando un resumen con SweetAlert2.
      * @param {SubmitEvent} e - Evento de envío del formulario.
      */
    const envioDatos = async (e) => {


        e.preventDefault(); // Evita envío del formulario
        //mostrar el mensaje donde se mostrarán los datos y el spinner
       
        try {
            //obtener el token del captcha y guardarlo en el campo hidden del formulario
            const recaptchaToken = await obtenerTokenRecaptcha();
            document.querySelector("#recaptchaToken").value = recaptchaToken;
            // Recoger datos con FormData y mostrar por consola
            const datos = new FormData(form);
            mostrarDatos(Object.fromEntries(datos));
        
        } catch (error) {
           console.log(error);
           
        }
    }
    /**
     * @description Muestra los datos del formulario en un SweetAlert2 con confirmación de envío.
     * @param {string} datos - Datos del formulario en formato JSON.
     
     */
    const mostrarDatos = (datos) => {
       
        
        const texto=`¿Desea enviar los datos del formulario?\nNombre: ${datos.nombre}\nAño Nacimiento:${datos.nacimiento}\nNivel de estudios:${datos.nivel}\nUsuario: ${datos.usuario}`
        if (confirm(texto)){
            estado.style.display = "flex";
          
             document.querySelector(".texto-estado").textContent = "Enviando datos...";
            setTimeout(() => {
                // Simular un retraso en el envío de datos
                document.querySelector(".texto-estado").textContent = "";
                estado.style.display = "none";
                resetFormulario();
                grabarCookies();

            }, 3000);
        }
    }

    /**
    * @description limpia y reinicia el formulario del registroel formulario
    */
    const resetFormulario = () => {
        form.reset(); //limpiar el formulario
        estado.style.display = "none";
    }


    //exportación pública
    return {
        init
    }

})();

appFormJornadas.init();
