import { Component, Input } from '@angular/core';
import { NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { Course } from '../../stores/course.service';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [NgClass, NgStyle, UpperCasePipe],
  templateUrl: './course-card.component.html',
  styleUrls: ['./course-card.component.css']
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;

  levelColor(level: Course['level']) {
    return level === 'advanced' ? '#9b2226' :
           level === 'intermediate' ? '#005f73' : '#2a9d8f';
  }
}

