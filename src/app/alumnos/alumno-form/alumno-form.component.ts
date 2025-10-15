import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AlumnosService } from '../../services/alumnos.service';

@Component({
  selector: 'app-alumno-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './alumno-form.component.html',
  styleUrls: ['./alumno-form.scss']
})
export class AlumnoFormComponent {
  alumnoForm: FormGroup;

  constructor(private fb: FormBuilder, private alumnosSvc: AlumnosService) {
    this.alumnoForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      curso: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.alumnoForm.valid) {
      this.alumnosSvc.addAlumno(this.alumnoForm.value).subscribe(() => {
        alert('Alumno agregado correctamente');
        this.alumnoForm.reset();
      });
    }
  }
}
