import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HostingServicesComponent } from '../hosting-services/hosting-services.component';

@Component({
  selector: 'app-technologies-logos',
  standalone: true,
  imports: [CommonModule, HostingServicesComponent],
  templateUrl: './technologies-logos.component.html',
  styleUrls: ['./technologies-logos.component.scss']
})
export class TechnologiesLogosComponent implements OnInit, OnDestroy {
  logos: string[] = [
    'assets/images/logos/tech-logo-1.png',
    'assets/images/logos/tech-logo-2.png',
    'assets/images/logos/tech-logo-3.png',
    'assets/images/logos/tech-logo-4.png',
    'assets/images/logos/tech-logo-5.png',
    'assets/images/logos/tech-logo-6.png',
    'assets/images/logos/tech-logo-7.png',
    'assets/images/logos/tech-logo-8.png',
    'assets/images/logos/tech-logo-9.png',
    'assets/images/logos/tech-logo-10.png',
    'assets/images/logos/tech-logo-11.png'
  ];

  ngOnInit(): void {
    // Component initialization
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }
}
