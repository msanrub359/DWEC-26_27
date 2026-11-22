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
    const article = document.querySelector('#article-1');
    article.className = "highlight rounded shadow";
  }

  /**
   * @description Añade varias clases al artículo usando classList.
   * Respeta las clases que ya tuviera.
   */
  const addClassList = () => {
    const article = document.querySelector('#article-1');
    article.classList.add('highlight', 'rounded', 'shadow');

  }

  /**
   * @description Elimina la última clase del elemento usando className
   */
  const delClassName = () => {

    const article = document.querySelector('#article-1');
    const clases = article.className.split(' '); // convierte la cadena de clases en un array
    clases.pop(); // elimina la última clase del array
    article.className = clases.join(' '); // vuelve a unir el array en una cadena y la asigna a className 

  }
  /**
   * @description Elimina la última clase del elemento usando classList
   */
  const delClassList = () => {
    const article = document.querySelector('#article-1');
    const clases = article.classList; // devuelve una colección de clases

    article.classList.remove(clases.pop); // elimina la última clase

  }
  /**
   * @description Añade un nuevo elemento a la lista de características
   */
  const addCaracteristic = () => {
    const list = document.querySelector('#caracteristicas-list'); // seleccionar la lista
    const nuevoItem = document.createElement('li'); // crear nuevo elemento li
    const items = document.querySelectorAll('#caracteristicas-list li').length;
    nuevoItem.textContent = `Característica ${items + 1}`; // establecer el texto del nuevo elemento
    list.appendChild(nuevoItem); // añadir el nuevo elemento al final de la lista
    //list.append(nuevoItem, "hola"); 
    //list.prepend(nuevoItem); //añade el nuevo elemento al principio de la lista
    //list.before(nuevoItem); //añade el nuevo elemento antes de la lista
    //list.after(nuevoItem); //añade el nuevo elemento después de la lista
    // list.insertAdjacentElement('beforeend', nuevoItem); //añade el nuevo elemento al final de la lista
    // list.insertAdjacentHTML('beforeend', `<li>Característica  ${items + 1}</li>`); //añade el nuevo elemento al principio de la lista
  }

  /**
   * @description Añade una característica en la posición que indique el usuario.
   * La posición total + 1 equivale a añadirla al final.
   */
  const addPosCaracteristic = () => {
    const list = document.querySelector('#caracteristicas-list');
    const total = list.querySelectorAll('li').length;
    const posicion = pedirNumero(`Introduzca posición entre 1 y ${total + 1}`, 1, total + 1);
    if (posicion === null) return;

    const nuevoItem = crearItem(`Característica ${total + 1}`);
    const referencia = list.children[posicion - 1] ?? null;  // null -> insertBefore añade al final
    list.insertBefore(nuevoItem, referencia);
  }
  /**
   * @description Elimina un elemento de la lista de características en una posición dada
   */
  const delCaracteristic = () => {
    const items = document.querySelectorAll('#caracteristicas-list li');
    if (items.length === 0) {
      alert('No hay características que eliminar.');
      return;
    }
    const posicion = pedirNumero(`Introduzca posición entre 1 y ${items.length}`, 1, items.length);
    if (posicion === null) return;

    items[posicion - 1].remove();   // sin necesidad de referenciar al padre
    // list.removeChild(items[posicion - 1]);  // forma clásica, con el padre
  }

  /**
   * @description Sustituye la característica de la posición indicada por otra con nuevo texto
   */
  const updateCaracteristic = () => {
     const list = document.querySelector('#caracteristicas-list');
    const items = list.querySelectorAll('li');
    if (items.length === 0) {
      alert('No hay características que modificar.');
      return;
    }
    const posicion = pedirNumero(`Introduzca posición entre 1 y ${items.length}`, 1, items.length);
    if (posicion === null) return;

    const nuevoTexto = prompt('Introduzca el nuevo texto para la característica');
    if (nuevoTexto === null || nuevoTexto.trim() === '') return;  // cancelado o vacío

    const nuevoItem = crearItem(nuevoTexto.trim());
    list.replaceChild(nuevoItem, items[posicion - 1]);
    //items[posicion - 1].replaceWith(nuevoItem);  // otra forma de hacerlo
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
    const sangria = '  '.repeat(nivel);

    if (nodo.nodeType === Node.TEXT_NODE) {
      if (!MOSTRAR_TEXTO) return;
      const texto = nodo.textContent.trim();
      const detalle = texto ? `"${texto.slice(0, 30)}"` : '(solo espacios en blanco)';
      console.log(`${sangria}#text tipo: ${nodo.nodeType} ${detalle}`);
      return;
    }

    console.log(`${sangria}${nodo.nodeName} tipo: ${nodo.nodeType}`);
    nodo.childNodes.forEach((hijo) => mostrarArbolDOM(hijo, nivel + 1));
  }
  /**
   * @description Muestra el árbol DOM en la consola
   */
  const showDOM = () => {
    console.clear()
    mostrarArbolDOM(document.documentElement);// 

  }
 /**
   * @description Muestra en consola las relaciones de parentesco de la lista de características.
   * Cada propiedad se imprime junto a su versión "Element" para ver la diferencia.
   */
  const traversingDOM = () => {
    const list = document.querySelector('#caracteristicas-list');
    console.clear();

    console.log('--- Hijos ---');
    console.log('childNodes (incluye texto y comentarios):', list.childNodes);
    console.log('children (solo elementos):', list.children);
    console.log(`childNodes.length = ${list.childNodes.length}, children.length = ${list.children.length}`);

    console.log('--- Primer y último hijo ---');
    console.log('firstChild:', list.firstChild);
    console.log('firstElementChild:', list.firstElementChild);
    console.log('lastChild:', list.lastChild);
    console.log('lastElementChild:', list.lastElementChild);

    console.log('--- Padre ---');
    console.log('parentNode:', list.parentNode);
    console.log('parentElement:', list.parentElement);

    console.log('--- Hermanos ---');
    console.log('previousSibling:', list.previousSibling);
    console.log('previousElementSibling:', list.previousElementSibling);
    console.log('nextSibling:', list.nextSibling);
    console.log('nextElementSibling:', list.nextElementSibling);
  }

  /* ------------------------------------------------------------------ */
  /*  Formulario                                                         */
  /* ------------------------------------------------------------------ */

  /**
   * @description Evita que el formulario recargue la página y muestra los datos en consola
   * @param {SubmitEvent} evento
   */
  const enviarFormulario = (evento) => {
    evento.preventDefault();
    const etiquetas = { name: 'Nombre', email: 'Email' };
    const datos = new FormData(evento.target);
    
    const titulo = document.createElement('h4');
    titulo.textContent = 'Datos recibidos';

    const lista = document.createElement('dl');
    for (const [campo, valor] of datos) {
      const dt = document.createElement('dt');
      dt.textContent = etiquetas[campo] ?? campo;
      const dd = document.createElement('dd');
      dd.textContent = valor;
      lista.append(dt, dd);
    }

    // replaceChildren vacía el contenedor y añade los nuevos hijos (así no se acumulan envíos)
    document.querySelector('#resultado').replaceChildren(titulo, lista);
    evento.target.reset();     // deja el formulario vacío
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
    const item = document.createElement('li');
    item.textContent = texto;                 // textContent: siempre texto, nunca HTML
    item.dataset.role = 'caracteristica';     // equivale a data-role="caracteristica"
    return item;
  }
  return {
    init
  }

})();

appManejoDOM.init()