export interface User {
  uid: string;
  email: string;
  displayName?: string;
}

export interface Worker {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface Action {
  id: string;
  workerId: string;
  type: string;
  timestamp: Date;
  duration: number; // in minutes
}

export interface Statistics {
  totalWorkers: number;
  activeWorkers: number;
  actionsPerWorker: { [workerId: string]: number };
  averageWorkDuration: number;
  mostActiveWorker: Worker | null;
}