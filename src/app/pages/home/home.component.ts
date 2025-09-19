import { Component } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';
import { UiService } from '../../stores/ui.service';
import { CourseService } from '../../stores/course.service';
import { StudentService } from '../../stores/student.service';
import { GalleryComponent } from '../../features/gallery/gallery.component';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgIf, NgClass, GalleryComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  constructor(public ui: UiService, public courses: CourseService, public students: StudentService) {}
}
