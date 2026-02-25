import { Component } from '@angular/core';
import { CursoService } from '../../services/curso-service';
import { Curso } from '../../models/curso.model';

@Component({
  selector: 'app-lista-cursos',
  templateUrl: './lista-cursos.component.html',
  styleUrl: './lista-cursos.component.scss',
})
export class ListaCursosComponent {
  constructor(private cursoService: CursoService) {}

  get cursos(): Curso[] {
    return this.cursoService.getCursos();
  }

  cambiarEstado(id: number) {
    this.cursoService.cambiarEstado(id);
  }

  eliminar(id: number) {
    this.cursoService.eliminarCurso(id);
  }
}
