import { signalStore, withState, withMethods, withComputed } from '@ngrx/signals';
import { inject } from '@angular/core';
import { WorkersStore } from './workers.store';
import { ActionsStore } from './actions.store';
import { Worker, Statistics, Action } from '../models';

interface StatisticsState {
  // No state, all computed
}

const initialState: StatisticsState = {};

export const StatisticsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods(() => {
    // No methods
    return {};
  }),
  withComputed((store) => {
    const workersStore = inject(WorkersStore);
    const actionsStore = inject(ActionsStore);

    return {
      statistics: () => {
        const workers = workersStore.workers();
        const actions = actionsStore.actions();
        const activeWorkers = workers.filter((w: Worker) => w.status === 'active');
        const actionsByWorker: { [workerId: string]: number } = {};
        actions.forEach((action: Action) => {
          actionsByWorker[action.workerId] = (actionsByWorker[action.workerId] || 0) + 1;
        });
        const totalDuration = actions.reduce((sum: number, a: Action) => sum + a.duration, 0);
        const averageWorkDuration = actions.length > 0 ? totalDuration / actions.length : 0;
        const mostActiveWorkerId = Object.keys(actionsByWorker).reduce((a, b) => actionsByWorker[a] > actionsByWorker[b] ? a : b, '');
        const mostActiveWorker = workers.find((w: Worker) => w.id === mostActiveWorkerId) || null;

        return {
          totalWorkers: workers.length,
          activeWorkers: activeWorkers.length,
          actionsPerWorker: actionsByWorker,
          averageWorkDuration,
          mostActiveWorker,
        } as Statistics;
      },
    };
  })
);