import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ScrollAnimationService {
  private observer: IntersectionObserver | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.initObserver();
    }
  }

  private initObserver(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add a small delay for smoother animation
            setTimeout(() => {
              entry.target.classList.add('animate-in');
            }, 50);
            
            // Stop observing after animation to improve performance
            this.observer?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: window.innerWidth <= 768 ? 0.1 : 0.15, // Lower threshold on mobile for better visibility
        rootMargin: '0px 0px -80px 0px' // Trigger earlier for smoother experience
      }
    );
  }

  observeElements(): void {
    if (!isPlatformBrowser(this.platformId) || !this.observer) {
      return;
    }

    // Observe all elements with scroll-animate classes
    const elements = document.querySelectorAll('.scroll-animate, .scroll-animate--fade-up, .scroll-animate--fade-down, .scroll-animate--fade-left, .scroll-animate--fade-right, .scroll-animate--scale, .scroll-animate--rotate, .scroll-animate--stagger, .scroll-animate--slide-up, .scroll-animate--bounce-in, .scroll-animate--zoom-in, .scroll-animate--stagger-enhanced, .scroll-animate--parallax, .scroll-animate--reveal');
    
    elements.forEach((element) => {
      this.observer?.observe(element);
    });
  }

  observeElement(element: Element): void {
    if (!isPlatformBrowser(this.platformId) || !this.observer) {
      return;
    }

    this.observer.observe(element);
  }

  unobserveElement(element: Element): void {
    if (!isPlatformBrowser(this.platformId) || !this.observer) {
      return;
    }

    this.observer.unobserve(element);
  }

  destroy(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
} 