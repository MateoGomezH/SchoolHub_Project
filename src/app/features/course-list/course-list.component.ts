import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { CourseService } from '../../stores/course.service';
import { CourseCardComponent } from '../../shared/course-card/course-card.component';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [NgFor, CourseCardComponent],
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.css']
})
export class CourseListComponent {
  constructor(public cs: CourseService) {}
  trackById = (_: number, item: any) => item.id;
}
