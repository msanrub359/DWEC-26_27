"use strict";

const appSessionStorage = (() => {
  const claveCifrado = "Clave&12_23";
  let clave;
  let valor;
  let capa;

  const init = () => {
     document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.querySelector("#formulario");
    clave = document.querySelector("#clave");
    valor = document.querySelector("#valor");
    capa = document.querySelector("#capa");
    const buscar = document.querySelector("#buscar");
    const listar = document.querySelector("#listar");
    const eliminar = document.querySelector("#eliminar");

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      crearElemento();
    });

    buscar.addEventListener("click", buscarElemento);
    listar.addEventListener("click", listarElementos);
    eliminar.addEventListener("click", eliminarElemento);
    });
  }
  
/**
 * @description Cifra un texto con AES usando la clave de cifrado definida en la constante claveCifrado. Requiere CryptoJS.
 * @param {string} texto 
 * @returns {string}
 */
  const cifrar = (texto) => {
    if (typeof CryptoJS === "undefined") {
      throw new Error("No se pudo cargar CryptoJS; comprueba la conexión e inténtalo de nuevo.");
    }
    // Ciframos el texto con AES y lo convertimos a string para guardarlo en SessionStorage.
    return CryptoJS.AES.encrypt(texto, claveCifrado).toString();
  };

  const descifrarSiEsNecesario = (texto) => {
    //
    if (typeof CryptoJS === "undefined") {
      throw new Error("No se pudo cargar CryptoJS para descifrar este dato.");
    }
    // Intentamos descifrar el texto con AES usando la clave de cifrado definida en la constante claveCifrado. Requiere CryptoJS.
    return CryptoJS.AES.decrypt(texto, claveCifrado).toString(CryptoJS.enc.Utf8);
  };

   /**
    * @description Muestra un mensaje de error en la capa de resultado.
    * @param {string} accion 
    * @param {Error} error 
    */
  const mostrarError = (accion, error) => {
    const detalle = error instanceof Error ? error.message : String(error);
    capa.textContent = `${accion}: ${detalle}`;
  };

   /**
    * @description Crea un elemento en SessionStorage con la clave y el valor introducidos en los inputs. El valor se cifra con AES usando la clave de cifrado definida en la constante claveCifrado. Requiere CryptoJS.
    * @returns 
    */
  const crearElemento = () => {
    const nombre = clave.value.trim();
    if (!nombre) {
      capa.textContent = "Introduce una clave para crear el dato.";
      return;
    }

    try {
      sessionStorage.setItem(nombre, cifrar(valor.value));
      capa.textContent = "Dato guardado. Se conservará al volver a visitar este sitio.";
      clave.value = "";
      valor.value = "";
    } catch (error) {
      mostrarError("No se pudo guardar el dato", error);
    }
  };

  /**
   * @description Busca un elemento en sessionStorage con la clave introducida en el input. Si existe, descifra el valor y lo muestra en el input de valor.
   */
  const buscarElemento = () => {
    const nombre = clave.value.trim();
    if (!nombre) {
      valor.value = "";
      capa.textContent = "Introduce una clave para buscar.";
      return;
    }

    try {
      const dato = sessionStorage.getItem(nombre);
      if (dato === null) {
        valor.value = "";
        capa.textContent = "El dato no existe en SessionStorage.";
        return;
      }

      valor.value = descifrarSiEsNecesario(dato);
      capa.textContent = `Dato encontrado: ${nombre}`;
    } catch (error) {
      mostrarError("No se pudo leer el dato", error);
    }
  };

   /**
    * @description Muestra en la capa un listado de todos los elementos guardados en SessionStorage.
    */
  const listarElementos = () => {
    try {
      const lineas = ["Listado de elementos"];
      for (let indice = 0; indice < sessionStorage.length; indice += 1) {
        const nombre = sessionStorage.key(indice);
        
        const dato = sessionStorage.getItem(nombre);
        if (dato !== null) {
          lineas.push(`${nombre}: ${descifrarSiEsNecesario(dato)}`);
        }
      }
      if (lineas.length === 1) {
        lineas.push("No hay datos guardados.");
      }
      capa.textContent = lineas.join("\n");
    } catch (error) {
      mostrarError("No se pudieron listar los datos", error);
    }
  };
/**
 * description Elimina un elemento de sessionStorage con la clave introducida en el input.
 * @returns 
 */
  const eliminarElemento = () => {
    const nombre = clave.value.trim();
    if (!nombre) {
      capa.textContent = "Introduce una clave para eliminar.";
      return;
    }

    try {
      if (sessionStorage.getItem(nombre) === null) {
        capa.textContent = "El dato no existe en SessionStorage.";
        return;
      }

      sessionStorage.removeItem(nombre);
      valor.value = "";
      capa.textContent = `Dato eliminado: ${nombre}`;
    } catch (error) {
      mostrarError("No se pudo eliminar el dato", error);
    }
  };

  return { init };
})();

appSessionStorage.init();

