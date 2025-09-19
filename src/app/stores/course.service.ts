import { Injectable, computed, signal } from '@angular/core';

export type Level = 'basic'|'intermediate'|'advanced';
export interface Course {
  id: number; name: string; level: Level; hours: number; image: string;
}

@Injectable({ providedIn: 'root' })
export class CourseService {
  courses = signal<Course[]>([
    { id: 1, name: 'Inglés 5°', level: 'basic', hours: 40, image: 'assets/img/english.jpg' },
    { id: 2, name: 'Ciencias', level: 'intermediate', hours: 32, image: 'assets/img/science.jpg' },
    { id: 3, name: 'Educación Física', level: 'basic', hours: 28, image: 'assets/img/pe.jpg' },
    { id: 4, name: 'Arte', level: 'advanced',  hours: 36, image: 'assets/img/art.jpg' }
  ]);

  total = computed(() => this.courses().length);

  selectedId = signal<number | null>(null);
  selected = computed(() => this.courses().find(c => c.id === this.selectedId()) ?? null);

  select = (id: number) => this.selectedId.set(id);
}
