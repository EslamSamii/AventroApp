import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SafeDomPipe } from '../../../../core/pipes/safe-dom.pipe';

interface Advantage {
  icon: string;
  title: string;
  description: string;
  highlight: string;
}

@Component({
  selector: 'app-why-choose-aventro',
  standalone: true,
  imports: [CommonModule, SafeDomPipe],
  templateUrl: './why-choose-aventro.component.html',
  styleUrls: ['./why-choose-aventro.component.scss']
})
export class WhyChooseAventroComponent {
  advantages: Advantage[] = [
    {
      icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      title: 'Pre-vetted Developers',
      description: 'We make sue that your website is placed in the hands of a trusted and quallified developer. No Backstreet outsourcing at Aventro!',
      highlight: '100% Verified'
    },
    {
      icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 10V3L4 14H11V21L20 10H13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      title: 'Smooth Setup',
      description: 'With Aventro, your project can get started within 24 hours, guided every step of the way by a dedicated project manager.',
      highlight: '48h Setup'
    },
    // {
    //   icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    //     <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    //     <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    //     <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    //     <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45768C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    //   </svg>`,
    //   title: 'Flexible Team Sizes',
    //   description: 'Scale from 1 developer to entire teams instantly. Add or remove resources based on your project needs.',
    //   highlight: 'Scale Anywhere'
    // },
    {
      icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1V23M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
      title: 'Transparent Pricing',
      description: "The price we give at the start is the price throughout. We don't add anything on to the final payment! Honest and clear from the get go.",
      highlight: 'No Hidden Costs'
    }
  ];
} 