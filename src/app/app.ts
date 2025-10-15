import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlumnosListComponent } from '../app/alumnos/alumnos-list/alumnos-list.component';
import { AlumnoFormComponent } from '../app/alumnos/alumno-form/alumno-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AlumnosListComponent, AlumnoFormComponent],
  template: `
    <h1 style="text-align:center; margin: 20px 0;">Gestión de Alumnos</h1>
    <app-alumnos-list></app-alumnos-list>
    <app-alumno-form></app-alumno-form>
  `,
})
export class App {}

