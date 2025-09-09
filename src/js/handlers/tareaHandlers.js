import { store } from "../state/store.js";
import { Tarea } from "../core/Tarea.js";
import { selectors } from "../dom/selectors.js";
import { createTareaElement } from "../dom/elements.js";

export function handleSubmitTarea(e) {
  e.preventDefault();

  const titulo = selectors.inputTitulo.value.trim();
  const descripcion = selectors.inputDescripcion.value.trim();
  const prioridad = selectors.inputPrioridad.value;
  const fecha = selectors.inputFecha.value;

  if (titulo === "") {
    alert("Por favor ingresa un título para el proyecto");
    return;
  } else if (descripcion === "") {
    alert("Por favor ingresa una descripción para la tarea");
    return;
  } else if (prioridad === "") {
    alert("Por favor ingresa una prioridad para la tarea");
    return;
  } else if (fecha === "") {
    alert("Por favor ingresa una fecha para la tarea");
    return;
  }

  const tarea = new Tarea(titulo, descripcion, fecha, prioridad);
  store.agregarTarea(tarea);

  const tareaElement = createTareaElement(tarea);
  selectors.listaTareas.appendChild(tareaElement);
  selectors.formTarea.reset();

  console.log("hola");
}
