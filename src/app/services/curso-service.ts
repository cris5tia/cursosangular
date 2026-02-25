import { Injectable } from '@angular/core';
import { Curso } from '../models/curso.model';

@Injectable({
  providedIn: 'root',
})
export class CursoService {
  private cursos: Curso[] = [];
  private nextId = 1;

  getCursos(): Curso[] {
    return this.cursos;
  }

  agregarCurso(
    nombre: string,
    duracion: number,
    nivel: 'Básico' | 'Intermedio' | 'Avanzado'
  ): void {
    const nuevo: Curso = {
      id: this.nextId++,
      nombre,
      duracion,
      nivel,
      estado: 'Activo',
    };
    this.cursos.push(nuevo);
  }

  cambiarEstado(id: number): void {
    const curso = this.cursos.find((c) => c.id === id);
    if (curso) {
      curso.estado = curso.estado === 'Activo' ? 'Inactivo' : 'Activo';
    }
  }

  eliminarCurso(id: number): void {
    this.cursos = this.cursos.filter((c) => c.id !== id);
  }
}
