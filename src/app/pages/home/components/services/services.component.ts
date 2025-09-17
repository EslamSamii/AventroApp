import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  services: Service[] = [
    {
      icon: 'assets/images/services-section/icon-reqrument.png',
      title: 'Recruitment',
      description: 'We connect you with top-tier tech talent tailored to your company’s needs. From sourcing to placement, we handle the entire recruitment process, ensuring you get the right fit, every time.'
    },
    {
      icon: 'assets/images/services-section/icon-outstaffing.png',
      title: 'Outstaffing',
      description: 'Scale your tech team effortlessly with our outstaffing solutions. We provide skilled professionals who integrate seamlessly with your team, giving you flexibility without the overhead.'
    },
    {
      icon: 'assets/images/services-section/icon-organization.png',
      title: 'Organizational Technical Development',
      description: 'We help tech companies optimize their organizational structure and technical processes. Our customized development plans ensure your teams are efficient, innovative,'
    },
    {
      icon: 'assets/images/services-section/icon-cto.png',
      title: 'CTO-as-a-Service',
      description: 'Access experienced CTOs without the long-term commitment. Our CTO-as-a-Service offers strategic leadership to guide your tech vision, manage teams, and drive innovation.'
    }
  ];
}
