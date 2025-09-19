import { Component } from '@angular/core';
import { StudentListComponent } from '../../features/student-list/student-list.component';

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [StudentListComponent],
  template: `<h2>Estudiantes</h2><app-student-list></app-student-list>`,
  styleUrls: ['./estudiantes.component.css']
})
export class EstudiantesComponent {}
