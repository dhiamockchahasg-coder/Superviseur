import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthStore } from '../../stores/auth.store';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <h2>{{ isLogin() ? 'Login' : 'Signup' }}</h2>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="email">Email</label>
            <input id="email" type="email" [(ngModel)]="email" name="email" required>
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input id="password" type="password" [(ngModel)]="password" name="password" required>
          </div>
          @if (!isLogin()) {
            <div class="form-group">
              <label for="displayName">Display Name</label>
              <input id="displayName" [(ngModel)]="displayName" name="displayName" required>
            </div>
          }
          <button type="submit" [disabled]="authStore.loading()">{{ authStore.loading() ? 'Loading...' : (isLogin() ? 'Login' : 'Signup') }}</button>
          @if (authStore.error()) {
            <p class="error">{{ authStore.error() }}</p>
          }
        </form>
        <button (click)="toggleMode()">{{ isLogin() ? 'Need an account? Signup' : 'Already have an account? Login' }}</button>
      </div>
    </div>
  `,
  styles: [`
    .auth-container { display: flex; justify-content: center; align-items: center; height: 100vh; }
    .auth-card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); width: 100%; max-width: 400px; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; }
    input { width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
    button { width: 100%; padding: 0.75rem; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
    button:disabled { background: #ccc; }
    .error { color: red; margin-top: 1rem; }
  `]
})
export class AuthComponent {
  isLogin = signal(true);
  email = '';
  password = '';
  displayName = '';

  public authStore = inject(AuthStore);
  private router = inject(Router);

  ngOnInit() {
    // Trigger auth state listener
    (this.authStore as any).listenToAuthState();
  }

  onSubmit() {
    if (this.isLogin()) {
      this.authStore.login(this.email, this.password);
    } else {
      this.authStore.signup(this.email, this.password, this.displayName);
    }
  }

  toggleMode() {
    this.isLogin.set(!this.isLogin());
  }
}