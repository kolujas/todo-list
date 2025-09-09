export const store = {
  state: {
    proyectos: [{ titulo: "Proyecto por defecto", tareas: [] }],
    proyectoActivo: null,
  },

  agregarProyecto(proyecto) {
    this.state.proyectos.push(proyecto);
    this.guardarEstado();
  },

  agregarTarea(tarea) {
    const proyectoActivo = this.state.proyectoActivo;
    if (proyectoActivo) {
      proyectoActivo.tareas.push(tarea);
      this.guardarEstado();
    }
  },

  getProyectos() {
    return this.state.proyectos;
  },

  setProyectoActivo(proyecto) {
    this.state.proyectoActivo = proyecto;
    this.guardarEstado();
  },

  guardarEstado() {
    localStorage.setItem("todoListState", JSON.stringify(this.state));
  },
};
