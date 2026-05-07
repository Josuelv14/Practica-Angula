import { Routes } from '@angular/router';
import { HomePage } from './features/home/pages/home-page';
import { ProfilePage } from './features/profile/pages/profile-page'; // Importante

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'profile', component: ProfilePage }, // Nueva ruta
  { path: '**', redirectTo: '' },
];