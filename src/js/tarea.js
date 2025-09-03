import { format } from "date-fns";

export class Tarea {
  constructor(titulo, descripcion, fecha) {
    this.title = titulo;
    this.description = descripcion;
    this.date = format(new Date(fecha), "dd-MM-yyyy");
  }
}
