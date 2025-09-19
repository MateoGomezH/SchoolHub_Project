import { Injectable, computed, signal } from '@angular/core';

export type Status = 'activo'|'pendiente'|'retirado';
export interface Student { id: number; name: string; avg: number; status: Status; }

@Injectable({ providedIn: 'root' })
export class StudentService {
  students = signal<Student[]>([
    { id: 1, name: 'Ana',   avg: 4.6, status: 'activo' },
    { id: 2, name: 'Luis',  avg: 3.2, status: 'pendiente' },
    { id: 3, name: 'Marta', avg: 2.9, status: 'retirado' }
  ]);

  total = computed(() => this.students().length);
  byId  = (id: number) => this.students().find(s => s.id === id) ?? null;
}
