import { Component, signal, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WorkersStore } from '../../stores/workers.store';
import { ActionsStore } from '../../stores/actions.store';
import { Worker } from '../../models';

@Component({
  selector: 'app-workers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './workers.component.html',
  styleUrls: ['./workers.component.scss']
})
export class WorkersComponent {
  newWorkerName = '';
  newWorkerEmail = '';

  @Output() dataInserted = new EventEmitter<void>();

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
      this.dataInserted.emit();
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
    this.dataInserted.emit();
  }
}