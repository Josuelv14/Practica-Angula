// En src/app/features/home/pages/home-page.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // Importa esto

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink], // Añade esto a los imports
  template: `
    <section style="text-align: center; margin-top: 5rem;">
      <h1>PPW Angular 21</h1>
      <p>Proyecto incremental listo para crecer.</p>
      <a routerLink="/profile">Ver mi Perfil</a> </section>
  `,
})
export class HomePage {}