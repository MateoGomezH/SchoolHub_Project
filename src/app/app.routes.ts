import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CursosComponent } from './pages/cursos/cursos.component';
import { EstudiantesComponent } from './pages/estudiantes/estudiantes.component';
import { HorariosComponent } from './pages/horarios/horarios.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Inicio' },
  { path: 'cursos', component: CursosComponent, title: 'Cursos' },
  { path: 'estudiantes', component: EstudiantesComponent, title: 'Estudiantes' },
  { path: 'horarios', component: HorariosComponent, title: 'Horarios' },
  { path: 'contacto', component: ContactoComponent, title: 'Contacto' },
  { path: '**', component: NotFoundComponent, title: 'No encontrado' }
];
