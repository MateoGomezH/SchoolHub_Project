import { Component, Input } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Course } from '../../stores/course.service';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [UpperCasePipe],
  templateUrl: './course-card.component.html',
  styleUrls: ['./course-card.component.css']
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;
}

