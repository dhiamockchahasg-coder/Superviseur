import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatisticsStore } from '../../stores/statistics.store';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss']
})
export class StatisticsComponent {
  public statisticsStore = inject(StatisticsStore);

  objectKeys(obj: any): string[] {
    return Object.keys(obj);
  }
}