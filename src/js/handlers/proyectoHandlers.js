import { store } from "../state/store.js";
import { Proyecto } from "../core/Proyecto.js";
import { selectors } from "../dom/selectors.js";
import { createProyectoElement } from "../dom/elements.js";

export function handleSubmitProyecto(e) {
  e.preventDefault();

  const titulo = selectors.inputProyecto.value.trim();
  if (titulo === "") {
    alert("Por favor ingresa un título para el proyecto");
    return;
  }

  const proyecto = new Proyecto(titulo);
  store.agregarProyecto(proyecto);

  const proyectoElement = createProyectoElement(proyecto);
  selectors.listaProyectos.appendChild(proyectoElement);
  selectors.formProyecto.reset();
  selectors.formTarea.classList.remove("hidden");
}
