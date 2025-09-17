import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface ToastData {
  message: string;
  success: boolean;
  type?: 'success' | 'error' | 'info' | 'warning';
}

@Injectable({
  providedIn: 'root'
})
export class ToasterService {
  public toaster$: Subject<ToastData> = new Subject<ToastData>();

  // Convenience methods for different toast types
  showSuccess(message: string) {
    this.toaster$.next({ message, success: true, type: 'success' });
  }

  showError(message: string) {
    this.toaster$.next({ message, success: false, type: 'error' });
  }

  showInfo(message: string) {
    this.toaster$.next({ message, success: true, type: 'info' });
  }

  showWarning(message: string) {
    this.toaster$.next({ message, success: true, type: 'warning' });
  }

  // Legacy method for backward compatibility
  showToast(message: string, success: boolean) {
    this.toaster$.next({ message, success, type: success ? 'success' : 'error' });
  }
}
