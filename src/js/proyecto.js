export class Proyecto {
  constructor(titulo) {
    this.titulo = titulo;
    this.tareas = [];
  }

  agregarTarea(tareaNueva) {
    this.tareas.push(tareaNueva);
  }
}
