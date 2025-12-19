import { Component, signal, effect, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WorkersComponent } from '../workers/workers.component';
import { StatisticsComponent } from '../statistics/statistics.component';
import { slideAnimation } from '../../animations/slide.animation';
import { AuthStore } from '../../stores/auth.store';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, WorkersComponent, StatisticsComponent],
  template: `
    <div class="dashboard">
      <header>
        <h1>Supervisor Dashboard</h1>
        <button (click)="authStore.logout()">Logout</button>
      </header>
      <main [@slide]="currentView()">
        @if (currentView() === 'workers') {
          <app-workers></app-workers>
        } @else {
          <app-statistics></app-statistics>
        }
      </main>
    </div>
  `,
  styles: [`
    .dashboard { height: 100vh; display: flex; flex-direction: column; }
    header { display: flex; justify-content: space-between; align-items: center; padding: 1rem; background: #f8f9fa; }
    main { flex: 1; overflow: hidden; }
  `],
  animations: [slideAnimation]
})
export class DashboardComponent implements OnInit {
  currentView = signal<'workers' | 'statistics'>('workers');

  public authStore = inject(AuthStore);

  ngOnInit() {
    // Auto toggle every 10 seconds
    setInterval(() => {
      this.currentView.set(this.currentView() === 'workers' ? 'statistics' : 'workers');
    }, 10000);
  }
}