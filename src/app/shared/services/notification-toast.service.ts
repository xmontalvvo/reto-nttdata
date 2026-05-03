import { Injectable, signal } from '@angular/core';

export type NotificationToastType = 'success' | 'error';

export interface NotificationToast {
  message: string;
  type: NotificationToastType;
}

@Injectable({ providedIn: 'root' })
export class NotificationToastService {
  
  readonly toast = signal<NotificationToast | null>(null);

  private dismissTimer = 0;

  show(message: string, type: NotificationToastType = 'success'): void {
    clearTimeout(this.dismissTimer);
    this.toast.set({ message, type });
    this.dismissTimer = window.setTimeout(() => this.toast.set(null), 3000);
  }
}
