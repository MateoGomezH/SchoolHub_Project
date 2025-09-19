import { Component } from '@angular/core';
import { NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, NgClass, NgStyle } from '@angular/common';
import { StudentService } from '../../stores/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault, NgClass, NgStyle],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent {
  constructor(public ss: StudentService) {}
  color(avg: number){ return avg>=4 ? 'green' : avg>=3 ? 'orange' : 'crimson'; }
}
