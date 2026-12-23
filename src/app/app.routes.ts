import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home.component').then(m => m.HomeComponent),
    title: 'आदित्य हेअर अँड ब्युटी युनिसेक्स सलून | Sangli'
  },
  { path: '**', redirectTo: '' }
];
