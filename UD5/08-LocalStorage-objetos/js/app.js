"use strict";

const appTareas = (() => {
  const claveStorage = "misTareas";
  let tareas = null;
  let formulario;
  let descripcion;
  let fecha;
  let capa;

  const init = () => {
    document.addEventListener("DOMContentLoaded", () => {
      formulario = document.querySelector("#formulario");
      descripcion = document.querySelector("#descripcionTarea");
      fecha = document.querySelector("#fecha");
      capa = document.querySelector("#capa");
      const botonListar = document.querySelector("#listar");
      //Desha
      const hoy = new Date();
      fecha.min = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1)}-${hoy.getDate()}`;
      console.log(fecha.min);

      formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        crearTarea();
      });
      botonListar.addEventListener("click", listarTareas);
      cargarTareas();
    });
  }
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
  * @description Carga las tareas desde localStorage y las valida. Si hay un error, muestra un mensaje en la capa de resultado.
  * @returns {void}
  */
    const cargarTareas = () => {
      try {
        const datosGuardados = localStorage.getItem(claveStorage);
        tareas = datosGuardados === null ? [] : JSON.parse(datosGuardados);
         // Validamos que los datos sean un array de objetos con las propiedades descrip y fecha.    
        capa.textContent = tareas.length === 0
          ? "No hay tareas guardadas. Añade la primera."
          : `Hay ${tareas.length} tarea(s) guardadas. Pulsa «Listar tareas» para verlas.`;
      } catch (error) {
       tareas = null;
        mostrarError("No se pudieron cargar las tareas", error);
      }
    };

    const crearTarea = () => {
      const descrip = descripcion.value.trim();
      // Validamos que la descripción no esté vacía
      if (!descrip) {
        capa.textContent = "Escribe una descripción para la tarea.";
        descripcion.focus();
        return;
      }
      if (tareas === null) {
        capa.textContent = "No se pueden guardar tareas hasta que se carguen los datos correctamente.";
        return;
      }

      const nuevaTarea = { descrip, fecha: fecha.value };
      
      tareas.push(nuevaTarea);
      try {
        localStorage.setItem(claveStorage, JSON.stringify(tareas));
        formulario.reset();
        capa.textContent = `Tarea guardada. Hay ${tareas.length} tarea(s) en total.`;
      } catch (error) {
        mostrarError("No se pudo guardar la tarea", error);
      }
    };

    const listarTareas = () => {
      if (tareas === null) {
        capa.textContent = "No se pueden mostrar las tareas porque no se pudieron cargar.";
        return;
      }
      if (tareas.length === 0) {
        capa.textContent = "No hay tareas guardadas.";
        return;
      }

      const lineas = ["Listado de tareas"];
      tareas.forEach((tarea, indice) => {
        lineas.push(`${indice + 1}. ${tarea.descrip} | Fecha: ${tarea.fecha || "Sin fecha"}`);
      });
      capa.textContent = lineas.join("\n");
    };

    return { init };
  })();

  
    appTareas.init();
  
