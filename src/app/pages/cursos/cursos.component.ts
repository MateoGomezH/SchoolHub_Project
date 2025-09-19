import { Component } from '@angular/core';
import { CourseListComponent } from '../../features/course-list/course-list.component';

@Component({
  selector: 'app-cursos',
  standalone: true,
  imports: [CourseListComponent],
  template: `<h2>Cursos</h2><app-course-list></app-course-list>`,
  styleUrls: ['./cursos.component.css']
})
export class CursosComponent {}
