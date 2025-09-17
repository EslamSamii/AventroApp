import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hosting-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hosting-services.component.html',
  styleUrls: ['./hosting-services.component.scss']
})
export class HostingServicesComponent implements OnInit, OnDestroy {
  isUKSelected = true; // Default to UK
  
  ukHosting = {
    title: 'UK Hosting',
    description: 'High-performance hosting service in the United Kingdom',
    price: '£25.99',
    currency: 'GBP',
    features: [
      'Fast UK-based servers',
      '99.9% uptime guarantee',
      '24/7 technical support',
      'Free SSL certificate',
      'Daily backups',
      'UK data center compliance'
    ]
  };
  
  middleEastHosting = {
    title: 'Middle East Hosting',
    description: 'Optimized hosting service for the Middle East region',
    price: '$20',
    currency: 'USD',
    features: [
      'Middle East optimized servers',
      'Low latency for regional users',
      'Arabic language support',
      'Local compliance standards',
      'Regional technical support',
      'Middle East data center'
    ]
  };

  get currentHosting() {
    return this.isUKSelected ? this.ukHosting : this.middleEastHosting;
  }

  toggleHosting() {
    this.isUKSelected = !this.isUKSelected;
  }

  ngOnInit(): void {
    // Component initialization
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }
}
