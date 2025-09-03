import { Tarea } from "./tarea.js";
import { Proyecto } from "./proyecto.js";

const nombreProyecto = document.querySelector("#nombre-proyecto");
const crearProyectoBtn = document.querySelector("#crear-proyecto");

const tituloInput = document.querySelector("#titulo");
const descripcionInput = document.querySelector("#descripcion");
const fechaInput = document.querySelector("#fecha");
const agregarTareaBtn = document.querySelector("#crear-tarea");

export const iniciarApp = (proyectos, setProyectoActivo) => {
  crearProyectoBtn.addEventListener("click", () => {
    if (nombreProyecto.value.trim() === "") {
      alert("Poné un nombre, bestia");
      return;
    }

    setProyectoActivo.push(proyectos);
  });
};

// export const renderizarProyecto = (dato) => {
//   const proyectoDiv = document.querySelector(".proyecto-agregado");
//   proyectoDiv.innerHTML = "";

//   const crearP = document.createElement("p");
//   crearP.textContent = dato.titulo;
//   proyectoDiv.appendChild(crearP);
// };
