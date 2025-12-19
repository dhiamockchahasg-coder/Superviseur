import { Component, signal, inject, effect } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { AuthStore } from '../stores/auth.store';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('app-superviseur');
  private authStore = inject(AuthStore);
  private router = inject(Router);

  constructor() {
    // Removed the effect to avoid conflicts with routing
  }
}
