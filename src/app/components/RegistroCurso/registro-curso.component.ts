import { Component } from '@angular/core';
import { CursoService } from '../../services/curso-service';

@Component({
  selector: 'app-registro-curso',
  templateUrl: './registro-curso.component.html',
  styleUrl: './registro-curso.component.scss',
})
export class RegistroCursoComponent {
  nombre = '';
  duracion: number | null = null;
  nivel: 'Básico' | 'Intermedio' | 'Avanzado' = 'Básico';

  constructor(private cursoService: CursoService) {}

  agregar() {
    if (!this.nombre.trim() || !this.duracion || this.duracion <= 0) return;
    this.cursoService.agregarCurso(this.nombre.trim(), this.duracion, this.nivel);
    this.nombre = '';
    this.duracion = null;
    this.nivel = 'Básico';
  }
}
