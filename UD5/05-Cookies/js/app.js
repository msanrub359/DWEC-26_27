"use strict";
const appCookies = (() => {

  let clave, valor, capa;

  const init = () => {
    // 1. Seleccionamos los elementos una vez. defer garantiza que ya existe el HTML.
    document.addEventListener("DOMContentLoaded", () => {
      clave = document.querySelector("#clave");
      valor = document.querySelector("#valor");
      capa = document.querySelector("#capa");
      const formulario= document.querySelector("#formulario");

      // 2. Cada evento llama a una función. El formulario también funciona con Enter.
      formulario.addEventListener("submit", (evento) => {
        evento.preventDefault(); // Evita enviar el formulario y recargar la página.
        crearCookie();

      })

      document.querySelector("#buscar").addEventListener("click", buscarCookie);
      document.querySelector("#listar").addEventListener("click", listarCookie);
      document.querySelector("#eliminar").addEventListener("click", delCookie);
    });
  }

  /**
   * @description Decodifica un texto con decodeURIComponent, que puede lanzar un error si el texto contiene un % incorrecto.
   * @param {string} texto texto a decodificar.
   * @returns {string} texto decodificado o el mismo texto si no se puede decodificar.
   */
  const decodificar = (texto) => {
    try {
      return decodeURIComponent(texto); 
    } catch {
      // Otra página puede haber guardado un % incorrecto. No detenemos el ejemplo.
      return texto;
    }
  }

  /**
   * @description Lee todas las cookies accesibles desde la página y devuelve un array de objetos {nombre, valor}.
   * @returns {Array<{nombre: string, valor: string}>} array de cookies.
   */
  const leerCookies = () => {
    // document.cookie devuelve un texto: "idioma=es; tema=oscuro".
    if (document.cookie === "") return [];

    const cookies = [];
    for (const entrada of document.cookie.split(";")) {
      const texto = entrada.trim();
      const separador = texto.indexOf("=");
      if (separador === -1) return; // No hay =, no es una cookie válida.
      // Cortamos por el primer = porque el valor puede contener otros.
      cookies.push({
        nombre: decodificar(texto.slice(0, separador)),
        valor: decodificar(texto.slice(separador + 1)),
      });
    }
    return cookies;
  }

  /**
   * @description
   * @returns {string} atributos de la cookie.
   */
  const atributosCookie = () => {
    // Path=/ comparte la cookie en las rutas del mismo sitio.
    // SameSite=Strict restringe su envío a contextos del mismo sitio.
    // Secure exige HTTPS: lo añadimos cuando usamos ese protocolo.
    const secure = location.protocol === "https:" ? "; Secure" : "";
    return `; SameSite=Strict; Path=/${secure}`;
  }

  /**
   * @description Crea o actualiza una cookie con el nombre y valor del formulario. Max-Age=3600 la caduca en 1 hora.
   * @returns {void}
   */
  const crearCookie = () => {
    const nombre = clave.value.trim();
    if (!nombre) {
      capa.textContent = "Introduce una clave para crear la cookie.";
      return;
    }

    // Codificamos tildes, espacios y signos como ; para conservar el dato.
    // Max-Age está en segundos: 3600 segundos = 1 hora.
    // Asignar document.cookie modifica UNA cookie, no reemplaza todo el listado.
    // Si coinciden nombre, ruta y dominio, se actualiza la existente.
    document.cookie = `${encodeURIComponent(nombre)}=${encodeURIComponent(valor.value)}; Max-Age=3600${atributosCookie()}`;
    const cookie = leerCookies().find((cookie) => cookie.nombre === nombre);
    // El navegador puede bloquear cookies: comprobamos el resultado.
    capa.textContent = cookie && cookie.valor === valor.value
      ? "Cookie guardada durante una hora. Puedes buscarla después de recargar."
      : "No se pudo guardar. Usa HTTP/HTTPS y comprueba los permisos de cookies.";
 
    //borrar inputs
    clave.value = "";
    valor.value = "";
    }

  /**
   * @description Muestra en la capa un listado de todas las cookies accesibles desde la página.
   */
  const listarCookie = () => {
    const cookies = leerCookies();
    const lineas = ["Listado de cookies"];
    for (const cookie of cookies) {
      lineas.push(`${cookie.nombre}: ${cookie.valor}`);
    }
    if (cookies.length === 0) {
      lineas.push("No hay cookies guardadas.");
    }
    // textContent muestra texto sin interpretarlo como etiquetas HTML.
    capa.textContent = lineas.join("\n");
  }

  /**
   * @description Busca una cookie por su nombre.
   * @returns {boolean} true si se encuentra, false en caso contrario.
   */
  const buscarCookie = () => {
    const nombre = clave.value.trim();
    if (!nombre) {
      capa.textContent = "Introduce una clave para buscar.";
      return false;
    }

    // find devuelve el primer objeto que cumple la condición, o undefined.
    const cookie = leerCookies().find((cookie) => cookie.nombre === nombre);
    if (!cookie) {
      valor.value = "";
      capa.textContent = "La cookie no existe o no es accesible desde esta página.";
      return false;
    }

    valor.value = cookie.valor;
    capa.textContent = `Cookie encontrada: ${cookie.nombre} = ${cookie.valor}`;
    return true;
  }

  /**
   * @description Elimina una cookie por su nombre.
   * @returns {void}
   */
  const delCookie = () => {
    if (!buscarCookie()) {
      return;
    }

    // Max-Age=0 la caduca inmediatamente. La ruta y el dominio deben coincidir
    // con los usados al crearla (aquí, Path=/ y sin atributo Domain).
    const nombre = clave.value.trim();
    document.cookie = `${encodeURIComponent(nombre)}=; Max-Age=0${atributosCookie()}`;
    if (leerCookies().some((cookie) => cookie.nombre === nombre)) {
      capa.textContent = "No se pudo eliminar. Puede haber otra cookie con igual nombre y distinta ruta o dominio.";
      return;
    }
    valor.value = "";
    capa.textContent = "Cookie eliminada.";
  }

  return { init };
})()

appCookies.init();
