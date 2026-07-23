import { Component } from '@angular/core';

export interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  tituloApp = 'DevTask - Panel de Control';

  tareas: Tarea[] = [
    { id: 1, titulo: 'Aprender comandos básicos de Git', completada: true },
    { id: 2, titulo: 'Crear componente en Angular', completada: false },
    { id: 3, titulo: 'Dockerizar la aplicación con Nginx', completada: false }
  ];

  nuevaTareaTexto: string = '';

  agregarTarea(): void {
    if (this.nuevaTareaTexto.trim() !== '') {
      const nueva: Tarea = {
        id: Date.now(),
        titulo: this.nuevaTareaTexto,
        completada: false
      };
      this.tareas.push(nueva);
      this.nuevaTareaTexto = '';
    }
  }

  cambiarEstado(tarea: Tarea): void {
    tarea.completada = !tarea.completada;
  }

  eliminarTarea(id: number): void {
    this.tareas = this.tareas.filter(t => t.id !== id);
  }
}