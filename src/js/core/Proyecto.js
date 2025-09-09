export class Proyecto {
  constructor(titulo) {
    this.id = crypto.randomUUID();
    this.titulo = titulo;
    this.tareas = [];
  }

  agregarTarea(tareaNueva) {
    this.tareas.push(tareaNueva);
  }

  eliminarTarea(id) {
    const index = this.tareas.findIndex((t) => t.id === id);
    if (index !== -1) {
      this.tareas.splice(index, 1);
    }
  }
}
