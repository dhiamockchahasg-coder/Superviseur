import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { signal, inject } from '@angular/core';
import { Firestore, collection, addDoc, collectionData } from '@angular/fire/firestore';
import { Action } from '../models';
import { map } from 'rxjs';

interface ActionsState {
  actions: Action[];
  loading: boolean;
  error: string | null;
}

const initialState: ActionsState = {
  actions: [],
  loading: false,
  error: null,
};

export const ActionsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => {
    const firestore = inject(Firestore);

    return {
      async logAction(action: Omit<Action, 'id'>) {
        patchState(store, { loading: true, error: null });
        try {
          await addDoc(collection(firestore, 'actions'), action);
        } catch (error: any) {
          patchState(store, { error: error.message });
        } finally {
          patchState(store, { loading: false });
        }
      },
      loadActions: () => {
        const actionsCollection = collection(firestore, 'actions');
        collectionData(actionsCollection, { idField: 'id' }).pipe(
          map(data => data as Action[])
        ).subscribe({
          next: (actions: Action[]) => {
            patchState(store, { actions });
          },
          error: (error) => {
            patchState(store, { error: error.message });
          },
        });
      },
    };
  }),
  withComputed((store) => ({
    actionsByWorker: () => {
      const actions = store.actions();
      const grouped: { [workerId: string]: Action[] } = {};
      actions.forEach((action: Action) => {
        if (!grouped[action.workerId]) grouped[action.workerId] = [];
        grouped[action.workerId].push(action);
      });
      return grouped;
    },
  }))
);