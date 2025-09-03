import "./css/index.css";
import { iniciarApp } from "./js/ui.js";
import { Proyecto } from "./js/proyecto.js";

const proyectos = [];

const setProyectoActivo = (proyecto) => {
  let proyectoActivo = proyecto;
};

const proyectoInicial = new Proyecto("Proyecto gordo");
proyectos.push(proyectoInicial);

iniciarApp(proyectos, setProyectoActivo);
