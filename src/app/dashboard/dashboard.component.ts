import { Component, signal, effect, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WorkersComponent } from '../workers/workers.component';
import { StatisticsComponent } from '../statistics/statistics.component';
import { slideAnimation } from '../../animations/slide.animation';
import { AuthStore } from '../../stores/auth.store';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, WorkersComponent, StatisticsComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  animations: [slideAnimation]
})
export class DashboardComponent implements OnInit, OnDestroy {
  currentView = signal<'workers' | 'statistics'>('workers');

  public authStore = inject(AuthStore);
  private router = inject(Router);
  private intervalId: any;

  constructor() {
    effect(() => {
      if (!this.authStore.isAuthenticated()) {
        this.router.navigate(['/auth']);
      }
    });
  }

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.currentView.update(view => view === 'workers' ? 'statistics' : 'workers');
    }, 10000); // 10 seconds
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  setView(view: 'workers' | 'statistics') {
    this.currentView.set(view);
  }

  onDataInserted() {
    this.setView('statistics');
  }
}