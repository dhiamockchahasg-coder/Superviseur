import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatisticsStore } from '../../stores/statistics.store';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="statistics">
      <h2>Statistics</h2>
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Workers</h3>
          <p>{{ statisticsStore.statistics().totalWorkers }}</p>
        </div>
        <div class="stat-card">
          <h3>Active Workers</h3>
          <p>{{ statisticsStore.statistics().activeWorkers }}</p>
        </div>
        <div class="stat-card">
          <h3>Average Work Duration</h3>
          <p>{{ statisticsStore.statistics().averageWorkDuration | number:'1.1-1' }} min</p>
        </div>
        <div class="stat-card">
          <h3>Most Active Worker</h3>
          <p>{{ statisticsStore.statistics().mostActiveWorker?.name || 'None' }}</p>
        </div>
      </div>
      <div class="actions-per-worker">
        <h3>Actions per Worker</h3>
        <ul>
          @for (workerId of objectKeys(statisticsStore.statistics().actionsPerWorker); track workerId) {
            <li>{{ workerId }}: {{ statisticsStore.statistics().actionsPerWorker[workerId] }}</li>
          }
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .statistics { padding: 1rem; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
    .stat-card { border: 1px solid #ccc; padding: 1rem; border-radius: 8px; text-align: center; }
    .actions-per-worker { border: 1px solid #ccc; padding: 1rem; border-radius: 8px; }
    ul { list-style: none; padding: 0; }
    li { padding: 0.5rem 0; }
  `]
})
export class StatisticsComponent {
  public statisticsStore = inject(StatisticsStore);

  objectKeys(obj: any): string[] {
    return Object.keys(obj);
  }
}