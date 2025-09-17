import { Component, Input, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-toaster',
  template: `
    @if (!closeToaster) {
    <div class="toast" 
         [class.success]="toasterData?.success" 
         [class.error]="!toasterData?.success"
         [class.info]="toasterData?.type === 'info'"
         [class.warning]="toasterData?.type === 'warning'">
      
      <!-- Background Glow -->
      <div class="toast__glow"></div>
      
      <!-- Icon Container -->
      <div class="toast__icon">
        @if (toasterData?.success) {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
          </svg>
        } @else if (toasterData?.type === 'info') {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
        } @else if (toasterData?.type === 'warning') {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
          </svg>
        } @else {
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        }
      </div>
      
      <!-- Content -->
      <div class="toast__content">
        <div class="toast__title">
          @if (toasterData?.success) {
            Success
          } @else if (toasterData?.type === 'info') {
            Information
          } @else if (toasterData?.type === 'warning') {
            Warning
          } @else {
            Error
          }
        </div>
        <div class="toast__message">{{toasterData?.message}}</div>
      </div>
      
      <!-- Close Button -->
      <button class="toast__close" (click)="closeToaster = true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
      </svg>
      </button>
      
      <!-- Progress Bar -->
      <div class="toast__progress"></div>
    </div>
      }
  `,
  styles: [`
    .toast {
      position: fixed;
      top: 120px;
      right: 48px;
      width: 400px;
      min-height: 80px;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 1.5rem;
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      z-index: 999999999999;
      cursor: default;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      animation: slideInRight 0.5s ease-out;
      overflow: hidden;
      
      // Glass effect layers
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(
          135deg,
          rgba(255, 255, 255, 0.1) 0%,
          rgba(255, 255, 255, 0.05) 50%,
          rgba(255, 255, 255, 0.08) 100%
        );
        border-radius: 20px;
        opacity: 0;
        transition: opacity 0.3s ease;
      }
      
      &::after {
        content: '';
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        border-radius: 22px;
        z-index: -1;
        opacity: 0;
        transition: opacity 0.3s ease;
      }
      
      &:hover {
        transform: translateY(-4px) scale(1.02);
        box-shadow: 
          0 20px 40px rgba(0, 0, 0, 0.3),
          0 0 0 1px rgba(255, 255, 255, 0.2);
        
        &::before {
          opacity: 1;
        }
      }
      
      // Success state
      &.success {
        border-color: rgba(34, 197, 94, 0.3);
        
        &::after {
          background: linear-gradient(45deg, #22c55e, #16a34a, #22c55e);
          opacity: 0.3;
        }
        
        .toast__glow {
          background: radial-gradient(circle at center, rgba(34, 197, 94, 0.2) 0%, transparent 70%);
        }
        
        .toast__icon {
          background: linear-gradient(135deg, #22c55e, #16a34a);
          color: white;
        }
        
        .toast__title {
          color: #22c55e;
        }
        
        .toast__progress {
          background: linear-gradient(90deg, #22c55e, #16a34a);
        }
      }
      
      // Error state
      &.error {
        border-color: rgba(239, 68, 68, 0.3);
        
        &::after {
          background: linear-gradient(45deg, #ef4444, #dc2626, #ef4444);
          opacity: 0.3;
        }
        
        .toast__glow {
          background: radial-gradient(circle at center, rgba(239, 68, 68, 0.2) 0%, transparent 70%);
        }
        
        .toast__icon {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
        }
        
        .toast__title {
          color: #ef4444;
        }
        
        .toast__progress {
          background: linear-gradient(90deg, #ef4444, #dc2626);
        }
      }
      
      // Info state
      &.info {
        border-color: rgba(59, 130, 246, 0.3);
        
        &::after {
          background: linear-gradient(45deg, #3b82f6, #2563eb, #3b82f6);
          opacity: 0.3;
        }
        
        .toast__glow {
          background: radial-gradient(circle at center, rgba(59, 130, 246, 0.2) 0%, transparent 70%);
        }
        
        .toast__icon {
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
        }
        
        .toast__title {
          color: #3b82f6;
        }
        
        .toast__progress {
          background: linear-gradient(90deg, #3b82f6, #2563eb);
        }
      }
      
      // Warning state
      &.warning {
        border-color: rgba(245, 158, 11, 0.3);
        
        &::after {
          background: linear-gradient(45deg, #f59e0b, #d97706, #f59e0b);
          opacity: 0.3;
        }
        
        .toast__glow {
          background: radial-gradient(circle at center, rgba(245, 158, 11, 0.2) 0%, transparent 70%);
        }
        
        .toast__icon {
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
        }
        
        .toast__title {
          color: #f59e0b;
        }
        
        .toast__progress {
          background: linear-gradient(90deg, #f59e0b, #d97706);
        }
      }
      
      @media (max-width: 768px) {
        width: calc(100vw - 2rem);
        right: 1rem;
        left: 1rem;
        transform: none;
      }
    }
    
    .toast__glow {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 100%;
      height: 100%;
      transform: translate(-50%, -50%);
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
    }
    
    .toast:hover .toast__glow {
      opacity: 1;
      animation: glowPulse 2s ease-in-out infinite;
    }
    
    .toast__icon {
      flex-shrink: 0;
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
      animation: iconPop 0.6s ease-out 0.2s both;
      
      svg {
        width: 24px;
        height: 24px;
        transition: transform 0.3s ease;
      }
      
      &:hover svg {
        transform: scale(1.1);
      }
    }
    
    .toast__content {
      flex: 1;
      min-width: 0;
      animation: fadeInUp 0.6s ease-out 0.3s both;
    }
    
    .toast__title {
      font-size: 1rem;
      font-weight: 700;
      margin-bottom: 0.25rem;
      letter-spacing: 0.025em;
    }
    
    .toast__message {
      font-size: 0.875rem;
      color:rgb(64, 64, 64);
      line-height: 1.5;
      font-weight: 500;
    }
    
    .toast__close {
      flex-shrink: 0;
      width: 32px;
      height: 32px;
      border: none;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      color: #94a3b8;
      animation: fadeIn 0.6s ease-out 0.4s both;
      
      &:hover {
        background: rgba(255, 255, 255, 0.2);
        color: white;
        transform: scale(1.1);
      }
      
      &:active {
        transform: scale(0.95);
      }

      svg {
        width: 16px;
        height: 16px;
      }
    }
    
    .toast__progress {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 3px;
      width: 100%;
      animation: progressShrink 5s linear forwards;
      }

    // Animations
    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(100%);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    
    @keyframes iconPop {
      from {
        opacity: 0;
        transform: scale(0.5);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
    
    @keyframes glowPulse {
      0%, 100% { opacity: 0.5; }
      50% { opacity: 1; }
    }
    
    @keyframes progressShrink {
      from {
        width: 100%;
      }
      to {
        width: 0%;
      }
    }
  `]
})
export class ToasterComponent implements OnInit, OnDestroy {
  @Input() toasterData?: {message: string, success: boolean, type?: 'success' | 'error' | 'info' | 'warning'};
  public closeToaster = false;
  private autoCloseTimer?: any;

  ngOnInit() {
    // Auto close after 5 seconds
    this.autoCloseTimer = setTimeout(() => {
      this.closeToaster = true;
    }, 5000);
  }

  ngOnDestroy() {
    if (this.autoCloseTimer) {
      clearTimeout(this.autoCloseTimer);
    }
  }
}
