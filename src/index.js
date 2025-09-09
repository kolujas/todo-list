import "./css/index.css";
import { selectors } from "./js/dom/selectors.js";
import { handleSubmitProyecto } from "./js/handlers/proyectoHandlers.js";
import { handleSubmitTarea } from "./js/handlers/tareaHandlers.js";
import { createProyectoElement } from "./js/dom/elements.js";
import { store } from "./js/state/store.js";

// Función de inicio
function iniciarApp() {
  obtenerDatosGuardados();
  setupEventListeners();
}

function obtenerDatosGuardados() {
  store.guardarEstado();
  const estadoGuardado = localStorage.getItem("todoListState");
  if (estadoGuardado) {
    store.state = JSON.parse(estadoGuardado);
    store.state.proyectos.forEach((proyecto) => {
      const proyectoElement = createProyectoElement(proyecto);
      selectors.listaProyectos.appendChild(proyectoElement);
    });
  }
}

if (!store.state.proyectoActivo && store.state.proyectos.length) {
  store.setProyectoActivo(store.state.proyectos[0]);
}

function setupEventListeners() {
  selectors.formProyecto.addEventListener("submit", handleSubmitProyecto);
  selectors.formTarea.addEventListener("submit", handleSubmitTarea);
}

document.addEventListener("DOMContentLoaded", iniciarApp);
