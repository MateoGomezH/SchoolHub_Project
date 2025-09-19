import { Component } from '@angular/core';
import { ScheduleTableComponent } from '../../features/schedule-table/schedule-table.component';
@Component({
  selector: 'app-horarios',
  standalone: true,
  imports: [ScheduleTableComponent],
  template: `<h2>Horarios</h2><app-schedule-table></app-schedule-table>`,
  styleUrls: ['./horarios.component.css']
})
export class HorariosComponent {}
