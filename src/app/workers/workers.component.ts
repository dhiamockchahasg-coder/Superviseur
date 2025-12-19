import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WorkersStore } from '../../stores/workers.store';
import { ActionsStore } from '../../stores/actions.store';
import { Worker } from '../../models';

@Component({
  selector: 'app-workers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="workers">
      <h2>Workers Management</h2>
      <div class="add-worker">
        <input [(ngModel)]="newWorkerName" placeholder="Name" name="name">
        <input [(ngModel)]="newWorkerEmail" placeholder="Email" name="email">
        <button (click)="addWorker()">Add Worker</button>
      </div>
      <div class="workers-list">
        @for (worker of workersStore.workers(); track worker.id) {
          <div class="worker-card">
            <h3>{{ worker.name }}</h3>
            <p>{{ worker.email }}</p>
            <p>Status: {{ worker.status }}</p>
            <button (click)="toggleStatus(worker)">Toggle Status</button>
            <button (click)="removeWorker(worker.id)">Remove</button>
            <button (click)="logAction(worker.id)">Log Action</button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .workers { padding: 1rem; }
    .add-worker { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
    input { padding: 0.5rem; }
    button { padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
    .workers-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1rem; }
    .worker-card { border: 1px solid #ccc; padding: 1rem; border-radius: 8px; }
  `]
})
export class WorkersComponent {
  newWorkerName = '';
  newWorkerEmail = '';

  public workersStore = inject(WorkersStore);
  public actionsStore = inject(ActionsStore);

  ngOnInit() {
    (this.workersStore as any).loadWorkers();
    (this.actionsStore as any).loadActions();
  }

  addWorker() {
    if (this.newWorkerName && this.newWorkerEmail) {
      this.workersStore.addWorker({
        name: this.newWorkerName,
        email: this.newWorkerEmail,
        status: 'active',
      });
      this.newWorkerName = '';
      this.newWorkerEmail = '';
    }
  }

  toggleStatus(worker: Worker) {
    const newStatus = worker.status === 'active' ? 'inactive' : 'active';
    this.workersStore.updateWorker(worker.id, { status: newStatus });
  }

  removeWorker(id: string) {
    this.workersStore.removeWorker(id);
  }

  logAction(workerId: string) {
    // For demo, log a random action
    this.actionsStore.logAction({
      workerId,
      type: 'Task Completed',
      timestamp: new Date(),
      duration: Math.floor(Math.random() * 60) + 10,
    });
  }
}