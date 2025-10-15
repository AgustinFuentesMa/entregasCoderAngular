import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Alumno } from '../models/alumno.model';

@Injectable({
  providedIn: 'root'
})
export class AlumnosService {
  private alumnos: Alumno[] = [
    { id: 1, nombre: 'Juan', apellido: 'Pérez', email: 'juan.perez@example.com', curso: 'Programacion' },
    { id: 2, nombre: 'María', apellido: 'López', email: 'maria.lopez@example.com', curso: 'Robotica' },
    { id: 3, nombre: 'Carlos', apellido: 'Gómez', email: 'carlos.gomez@example.com', curso: 'Lego Spyke' }
  ];

  private alumnosSubject = new BehaviorSubject<Alumno[]>(this.alumnos);
  alumnos$ = this.alumnosSubject.asObservable();

  getAll(): Observable<Alumno[]> {
    return this.alumnos$;
  }

  delete(id: number): Observable<void> {
    this.alumnos = this.alumnos.filter(a => a.id !== id);
    this.alumnosSubject.next(this.alumnos);
    return of(void 0);
  }

  addAlumno(alumno: Alumno): Observable<Alumno> {
    const newAlumno = { ...alumno, id: this.getNextId() };
    this.alumnos.push(newAlumno);
    this.alumnosSubject.next(this.alumnos);
    return of(newAlumno);
  }

  private getNextId(): number {
    return this.alumnos.length > 0 ? Math.max(...this.alumnos.map(a => a.id)) + 1 : 1;
  }
}
