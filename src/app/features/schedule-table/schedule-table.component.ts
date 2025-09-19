import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-schedule-table',
  standalone: true,
  imports: [NgFor],
  templateUrl: './schedule-table.component.html',
  styleUrls: ['./schedule-table.component.css']
})
export class ScheduleTableComponent {
  rows = [
    { day:'Lunes',    slot:'1ª', subject:'Ciencias' },
    { day:'Lunes',    slot:'2ª', subject:'Ciencias' },
    { day:'Miércoles',slot:'3ª', subject:'PhE' },
  ];
}
