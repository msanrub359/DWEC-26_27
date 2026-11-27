"use strict"
/**
     * @description valida el captcha
     * @returns {Promise} devuelve el token o el error
     */
export const obtenerTokenRecaptcha = async () => {
    const siteKey = document.querySelector('meta[name="recaptcha-site-key"]').content.trim();
    if (!siteKey ) {
      throw new Error("Configura tu clave pública de reCAPTCHA v3 en el HTML.");
    }

    if (!window.grecaptcha) {
      throw new Error("No se pudo cargar reCAPTCHA.");
    }

    await new Promise((resolve) => window.grecaptcha.ready(resolve));
    return window.grecaptcha.execute(siteKey, { action: "submit" });
  };

/**
     * @description comprueba validaciones cada vez que se introduce dato
     * @param {event} e 
     */
export const comprobar = (objeto) => {

    // const objeto = e.target; //establecer el objeto que produce el evento
    //establecer el span donde se mostrará o limpiará el error
    const error = document.querySelector(`#error${objeto.id}`);

    //evaluar si hay error
    switch (true) {
        case objeto.validity.valid: //si cumple todas las condiciones
            error.textContent = "";
            break;
        case objeto.validity.valueMissing: //Está vacío
            error.textContent = "El campo es requerido";
            break;
        case objeto.validity.rangeUnderflow: //Si no cumple la condición min
            error.textContent = `Debe ser mayor o igual que ${objeto.min}`;
            break;
        case objeto.validity.rangeOverflow: //Si no cumple la condición max
            error.textContent = `Debe ser mayor o igual que ${objeto.max}`;
            break;
        case objeto.validity.tooShort: //Si no cumple la condición minlength
            error.textContent = `Demasiado corto, mínimo ${objeto.minlength} caracteres`;
            break;
        case objeto.validity.tooLong: //Si no cumple la condición maxLength
            error.textContent = `Demasiado largo, máximo ${objeto.maxLength} caracteres`;
            break;
        case objeto.validity.patternMismatch: //Si no cumple la condición de expresión regular
            error.textContent = `El formato no coincide con el patrón esperado`;
            break;
        default:
            error.textContent = "Valor no válido"
            break;
    }
     habilitarSubmit(); 
}
 /**
     * @description se comprueba que no hay errores y se habilita el botón 
     */
export const habilitarSubmit = () => {
        // Comprobaciones base con Constraint Validation API
        const radioNivel= document.querySelectorAll("[name=nivel]")
        const formulario=document.querySelector("#registroForm")
        let valido = formulario.checkValidity();

        //validar los radios
        const radiosOk = [...radioNivel].some(r => r.checked); //devuelve true si está seleccionado

        // Validar todo en conjunto
        valido = valido && radiosOk;

        // Habilitar o deshabilitar el botón Enviar
       document.querySelector(".btn-enviar").disabled = !valido;
    }
export const leerCookies = () => {
        let intentos = localStorage.getItem("misEnvios"); //si no hay cookie crea un array vacío
        if (intentos) {
            intentos = JSON.parse(intentos)
            document.querySelector(".intentos").textContent = `Número de intentos de envío: ${intentos.envios}`
        }
    }
export const grabarCookies = () => {
        let intentos = JSON.parse(localStorage.getItem("misEnvios")) || { envios: 0, fechaLast: null };
        intentos.envios += 1;
        intentos.fechaLast = new Date().toLocaleDateString();

        localStorage.setItem("misEnvios", JSON.stringify(intentos));
        document.querySelector(".intentos").textContent = `Número de intentos de envío: ${intentos.envios}`;
    }

