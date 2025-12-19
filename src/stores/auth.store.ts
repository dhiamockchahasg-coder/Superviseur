import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';
import { signal, inject } from '@angular/core';
import { Auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, User as FirebaseUser } from '@angular/fire/auth';
import { User } from '../models';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store) => {
    const auth = inject(Auth);

    return {
      async login(email: string, password: string) {
        patchState(store, { loading: true, error: null });
        try {
          await signInWithEmailAndPassword(auth, email, password);
        } catch (error: any) {
          patchState(store, { error: error.message });
        } finally {
          patchState(store, { loading: false });
        }
      },
      async signup(email: string, password: string, displayName: string) {
        patchState(store, { loading: true, error: null });
        try {
          const result = await createUserWithEmailAndPassword(auth, email, password);
          // Update display name if needed
        } catch (error: any) {
          patchState(store, { error: error.message });
        } finally {
          patchState(store, { loading: false });
        }
      },
      async logout() {
        patchState(store, { loading: true });
        try {
          await signOut(auth);
        } catch (error: any) {
          patchState(store, { error: error.message });
        } finally {
          patchState(store, { loading: false });
        }
      },
      listenToAuthState: () => {
        onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
          if (firebaseUser) {
            const user: User = {
              uid: firebaseUser.uid,
              email: firebaseUser.email!,
              displayName: firebaseUser.displayName || undefined,
            };
            patchState(store, { user });
          } else {
            patchState(store, { user: null });
          }
        });
      },
    };
  }),
  withComputed((store) => ({
    isAuthenticated: () => !!store.user(),
  }))
);