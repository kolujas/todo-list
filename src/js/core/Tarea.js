import { format } from "date-fns";

export class Tarea {
  constructor(titulo, descripcion, fecha, prioridad) {
    this.id = crypto.randomUUID();
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.fecha = format(new Date(fecha), "dd-MM-yyyy");
    this.completada = false;
    this.prioridad = prioridad;
  }
}
