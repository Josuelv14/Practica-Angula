import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  templateUrl: './profile-page.html',
})
export class ProfilePage {
  // Signals: Estado básico
  readonly firstName = signal('Josué');
  readonly lastName = signal('Valdez');
  readonly age = signal(20); // Puedes poner tu edad real
  readonly skills = signal(['Angular', 'TypeScript', 'Java', 'SQL']);

  // Computed: Se actualiza solo cuando firstName o lastName cambian
  readonly fullName = computed(() => `${this.firstName()} ${this.lastName()}`);

  // Paso 5: Categoría de edad
  readonly ageCategory = computed(() => {
    const value = this.age();
    if (value < 18) return 'minor';
    if (value < 30) return 'young';
    if (value < 60) return 'adult';
    return 'senior';
  });

  // Paso 3: Función para cambiar datos
  changeData() {
    this.firstName.set('Alucard'); // Tu alias
    this.lastName.set('Developer');
    this.age.set(21);
  }
}