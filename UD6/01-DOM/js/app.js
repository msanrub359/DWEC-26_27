"use strict"
const appManejoDOM = (() => {
  /** Si es false, el árbol DOM de la consola oculta los nodos de texto */
  const MOSTRAR_TEXTO = true;

  const init = () => {
    document.addEventListener("DOMContentLoaded", () => {

      document.querySelector('#btn-add-classlist').addEventListener('click', addClassList);
      document.querySelector('#btn-add-classname').addEventListener('click', addClassName);
      document.querySelector('#btn-del-classlist').addEventListener('click', delClassList);
      document.querySelector('#btn-del-classname').addEventListener('click', delClassName);
      document.querySelector('#btn-add-item').addEventListener('click', addCaracteristic);
      document.querySelector('#btn-addPos-item').addEventListener('click', addPosCaracteristic);
      document.querySelector('#btn-remove-item').addEventListener('click', delCaracteristic);
      document.querySelector('#btn-update-item').addEventListener('click', updateCaracteristic);
      document.querySelector('#btn-show-tree').addEventListener('click', showDOM);
      document.querySelector('#btn-traversing').addEventListener('click', traversingDOM);
      document.querySelector('#contact-form').addEventListener('submit', enviarFormulario);
    })
  }
  /**
   * @description Añade varias clases al elemento usando className 
   * Reemplaza todas las clases que hubiera
   */
  const addClassName = () => {
    
  }

  /**
   * @description Añade varias clases al artículo usando classList.
   * Respeta las clases que ya tuviera.
   */
  const addClassList = () => {
   

  }

  /**
   * @description Elimina la última clase del elemento usando className
   */
  const delClassName = () => {

   

  }
  /**
   * @description Elimina la última clase del elemento usando classList
   */
  const delClassList = () => {
    

  }
  /**
   * @description Añade un nuevo elemento a la lista de características
   */
  const addCaracteristic = () => {
   
  }

  /**
   * @description Añade una característica en la posición que indique el usuario.
   * La posición total + 1 equivale a añadirla al final.
   */
  const addPosCaracteristic = () => {
   
  }
  /**
   * @description Elimina un elemento de la lista de características en una posición dada
   */
  const delCaracteristic = () => {
    
  }

  /**
   * @description Sustituye la característica de la posición indicada por otra con nuevo texto
   */
  const updateCaracteristic = () => {
    
  }
  /* ------------------------------------------------------------------ */
  /*  Árbol DOM y traversing                                             */
  /* ------------------------------------------------------------------ */

  /**
   * @description Recorre el árbol DOM mostrando en consola el nombre y el tipo de cada nodo,
   * con sangría según su profundidad.
   * @param {Node} nodo Nodo desde el que se empieza a recorrer
   * @param {number} [nivel=0] Profundidad actual (para la sangría)
   */
   const mostrarArbolDOM = (nodo, nivel = 0) => {
    
  
  }
  /**
   * @description Muestra el árbol DOM en la consola
   */
  const showDOM = () => {
   

  }
 /**
   * @description Muestra en consola las relaciones de parentesco de la lista de características.
   * Cada propiedad se imprime junto a su versión "Element" para ver la diferencia.
   */
  const traversingDOM = () => {
  

   
  }

  /* ------------------------------------------------------------------ */
  /*  Formulario                                                         */
  /* ------------------------------------------------------------------ */

  /**
   * @description Evita que el formulario recargue la página y muestra los datos en consola
   * @param {SubmitEvent} evento
   */
  const enviarFormulario = (evento) => {
   
   
  }
  /* ------------------------------------------------------------------ */
  /*  Utilidades                                                         */
  /* ------------------------------------------------------------------ */
  /**
  * @description Pide un número entero con prompt() y lo valida
  * @param {string} mensaje Texto que se muestra al usuario
  * @param {number} min Valor mínimo permitido
  * @param {number} max Valor máximo permitido
  * @returns {number|null} El número, o null si se cancela o no es válido
  */
  const pedirNumero = (mensaje, min, max) => {
    const respuesta = prompt(mensaje);
    if (respuesta === null) return null;               // el usuario pulsó Cancelar
    const numero = Number(respuesta);
    if (!Number.isInteger(numero) || numero < min || numero > max) {
      alert(`Valor no válido. Debe ser un número entero entre ${min} y ${max}.`);
      return null;
    }
    return numero;
  }

  /**
   * @description Crea un <li> de característica con el mismo formato que los originales
   * @param {string} texto Texto del elemento
   * @returns {HTMLLIElement}
   */
  const crearItem = (texto) => {
   
  }
  return {
    init
  }

})();

appManejoDOM.init()
