import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToasterService } from './core/services/toaster.service';
import { Subject, takeUntil } from 'rxjs';
import { ToasterComponent } from './shared/components/toaster/toaster.component';
import { CommonModule } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { ScrollAnimationService } from './core/services/scroll-animation.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToasterComponent, CommonModule, NavbarComponent, FooterComponent],
  template: `
    <app-navbar style="position: relative; z-index: 1000;" class="scroll-animate--fade-down animate-in"/>
    <router-outlet></router-outlet>
    <app-footer class="scroll-animate--fade-up"/>
    @if (toasterData) {
      <app-toaster [toasterData]="toasterData"/>
    }
  `
})
export class AppComponent implements OnInit, OnDestroy {
  public toasterData: {message: string, success: boolean} | undefined = undefined;
  private _destroy$ = new Subject<void>();

  constructor(
    private _ToasterService: ToasterService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private scrollAnimationService: ScrollAnimationService
  ) {}

  ngOnInit(): void {
    this._ToasterService.toaster$.pipe(takeUntil(this._destroy$)).subscribe({
      next: (res) => {
        this.toasterData = res;
        setTimeout(() => {
          this.toasterData = undefined;
        }, 4000);
      }
    });

    if (isPlatformBrowser(this.platformId)) {
      // Initialize scroll animations after a short delay to ensure DOM is ready
      setTimeout(() => {
        this.scrollAnimationService.observeElements();
      }, 100);
    }
  }

  ngOnDestroy(): void {
    this._destroy$.next();
    this._destroy$.complete();
    this.scrollAnimationService.destroy();
  }
}
