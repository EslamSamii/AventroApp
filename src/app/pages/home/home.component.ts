import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { HomeHeaderComponent } from './components/home-header/home-header.component';

import { HowItWorksComponent } from './components/how-it-works/how-it-works.component';
import { WhyChooseAventroComponent } from './components/why-choose-aventro/why-choose-aventro.component';
import { FaqsComponent } from './components/faqs/faqs.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';
import { ScrollAnimationService } from '../../core/services/scroll-animation.service';
import { OurProjectsComponent } from './components/our-projects/our-projects.component';
import { TechnologiesLogosComponent } from './components/technologies-logos/technologies-logos.component';
import { HostingServicesComponent } from './components/hosting-services/hosting-services.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HomeHeaderComponent,
    HowItWorksComponent,
    WhyChooseAventroComponent,
    OurProjectsComponent,
    TechnologiesLogosComponent,
    HostingServicesComponent,
    FaqsComponent,
    AboutUsComponent,
    ContactFormComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private scrollAnimationService: ScrollAnimationService
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Initialize scroll animations after a short delay to ensure DOM is ready
      setTimeout(() => {
        this.scrollAnimationService.observeElements();
      }, 100);
    }
  }

  ngOnDestroy(): void {
    this.scrollAnimationService.destroy();
  }
}
