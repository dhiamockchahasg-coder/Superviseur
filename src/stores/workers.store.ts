import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { signal, inject } from '@angular/core';
import { Firestore, collection, addDoc, updateDoc, deleteDoc, doc, collectionData } from '@angular/fire/firestore';
import { Worker } from '../models';
import { map } from 'rxjs';

interface WorkersState {
  workers: Worker[];
  loading: boolean;
  error: string | null;
}

const initialState: WorkersState = {
  workers: [],
  loading: false,
  error: null,
};

export const WorkersStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => {
    const firestore = inject(Firestore);

    return {
      async addWorker(worker: Omit<Worker, 'id' | 'createdAt' | 'updatedAt'>) {
        patchState(store, { loading: true, error: null });
        try {
          const now = new Date();
          await addDoc(collection(firestore, 'workers'), {
            ...worker,
            createdAt: now,
            updatedAt: now,
          });
        } catch (error: any) {
          patchState(store, { error: error.message });
        } finally {
          patchState(store, { loading: false });
        }
      },
      async updateWorker(id: string, updates: Partial<Worker>) {
        patchState(store, { loading: true, error: null });
        try {
          await updateDoc(doc(firestore, 'workers', id), {
            ...updates,
            updatedAt: new Date(),
          });
        } catch (error: any) {
          patchState(store, { error: error.message });
        } finally {
          patchState(store, { loading: false });
        }
      },
      async removeWorker(id: string) {
        patchState(store, { loading: true, error: null });
        try {
          await deleteDoc(doc(firestore, 'workers', id));
        } catch (error: any) {
          patchState(store, { error: error.message });
        } finally {
          patchState(store, { loading: false });
        }
      },
      loadWorkers: () => {
        const workersCollection = collection(firestore, 'workers');
        collectionData(workersCollection, { idField: 'id' }).pipe(
          map(data => data as Worker[])
        ).subscribe({
          next: (workers: Worker[]) => {
            patchState(store, { workers });
          },
          error: (error) => {
            patchState(store, { error: error.message });
          },
        });
      },
    };
  }),
  withComputed((store) => ({
    activeWorkers: () => store.workers().filter((w: Worker) => w.status === 'active'),
    totalWorkers: () => store.workers().length,
  }))
);