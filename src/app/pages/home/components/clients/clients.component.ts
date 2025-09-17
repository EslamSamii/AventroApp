import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="clients" class="clients">
      <div class="clients__logo-grid">
        <ng-container *ngFor="let logo of clientLogos">
          <img [src]="logo" alt="Client Logo" class="clients__logo">
        </ng-container>
        <ng-container *ngFor="let logo of clientLogos">
          <img [src]="logo" alt="Client Logo" class="clients__logo">
        </ng-container>
      </div>
    </section>
  `,
  styleUrls: ['./clients.component.scss']
})
export class ClientsComponent {
  clientLogos: string[] = [
    'assets/images/sponsors/appetito.png',
    'assets/images/sponsors/ta3med.png',
    'assets/images/sponsors/qistas.png',
    'assets/images/sponsors/flyakeed.png',
    'assets/images/sponsors/yaschools.png',
    'assets/images/sponsors/rasmal.png',
    'assets/images/sponsors/elham.png',
    'assets/images/sponsors/tarmeez.png',
  ];
}
