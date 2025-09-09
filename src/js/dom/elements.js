import { store } from "../state/store.js";

export const createProyectoElement = (proyecto, esActivo) => {
  const item = document.createElement("div");

  item.className = "proyecto-item";
  item.dataset.id = proyecto.id;
  item.textContent = proyecto.titulo;
  if (esActivo) item.classList.add("activo");

  item.classList.add("item-proyecto");

  item.addEventListener("click", () => {
    store.setProyectoActivo(proyecto);
    console.log("Proyecto activo:", store.state.proyectoActivo);
  });
  return item;
};

export const createTareaElement = (tarea) => {
  const item = document.createElement("div");
  item.classList.add("item-tarea");

  const titulo = document.createElement("h3");
  titulo.textContent = tarea.titulo;

  const descripcion = document.createElement("p");
  descripcion.textContent = tarea.descripcion;

  const fecha = document.createElement("span");
  fecha.textContent = tarea.fecha;
  fecha.classList.add("fecha");

  const prioridad = document.createElement("span");
  prioridad.textContent = tarea.prioridad;
  prioridad.classList.add("prioridad");

  item.appendChild(titulo);
  item.appendChild(descripcion);
  item.appendChild(fecha);
  item.appendChild(prioridad);

  return item;
};
