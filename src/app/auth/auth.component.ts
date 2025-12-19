import { Component, signal, inject, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthStore } from '../../stores/auth.store';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
  isLogin = signal(true);
  email = '';
  password = '';
  displayName = '';

  public authStore = inject(AuthStore);
  private router = inject(Router);

  constructor() {
    effect(() => {
      if (this.authStore.isAuthenticated()) {
        this.router.navigate(['/dashboard']);
      }
    });
  }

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