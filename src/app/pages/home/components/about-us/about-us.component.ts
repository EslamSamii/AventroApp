import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TeamMember {
  name: string;
  role: string;
  description: string;
  image: string;
}

interface CompanyStat {
  number: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent {
  teamMembers: TeamMember[] = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      description: 'Visionary leader with 15+ years in tech innovation and team building.',
      image: 'assets/images/team/ceo.jpg'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      description: 'Technical expert specializing in scalable architecture and emerging technologies.',
      image: 'assets/images/team/cto.jpg'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Operations',
      description: 'Operations specialist ensuring seamless project delivery and client satisfaction.',
      image: 'assets/images/team/operations.jpg'
    }
  ];

  companyStats: CompanyStat[] = [
    {
      number: '500+',
      label: 'Projects Delivered',
      icon: '🎯'
    },
    {
      number: '50+',
      label: 'Expert Developers',
      icon: '👨‍💻'
    },
    {
      number: '99%',
      label: 'Client Satisfaction',
      icon: '⭐'
    },
    {
      number: '24/7',
      label: 'Support Available',
      icon: '🔄'
    }
  ];

  onMouseMove(event: MouseEvent, element: EventTarget | null) {
    if (!element) return;
    const htmlElement = element as HTMLElement;
    const rect = htmlElement.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Calculate center of the card
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate mouse position relative to center (normalized between -1 and 1)
    const mouseX = (x - centerX) / centerX;
    const mouseY = (y - centerY) / centerY;
    
    // Enhanced rotation with smoother curves and better limits
    const rotateX = mouseY * -12; // Reduced from 15 to 12 for smoother effect
    const rotateY = mouseX * 12;
    
    // Add subtle scale effect based on mouse position
    const scale = 1 + Math.abs(mouseX) * 0.02 + Math.abs(mouseY) * 0.02;
    
    // Calculate glow intensity based on mouse distance from center
    const distanceFromCenter = Math.sqrt(mouseX * mouseX + mouseY * mouseY);
    const glowIntensity = Math.max(0, 1 - distanceFromCenter) * 0.8;
    
    // Calculate transform origin for more natural perspective
    const transformOriginX = 50 + mouseX * 20; // Dynamic transform origin
    const transformOriginY = 50 + mouseY * 20;
    
    // Enhanced CSS variables with better precision
    htmlElement.style.setProperty('--mouse-x', `${x}px`);
    htmlElement.style.setProperty('--mouse-y', `${y}px`);
    htmlElement.style.setProperty('--rotate-x', `${rotateX}deg`);
    htmlElement.style.setProperty('--rotate-y', `${rotateY}deg`);
    htmlElement.style.setProperty('--scale', scale.toString());
    htmlElement.style.setProperty('--glow-intensity', glowIntensity.toString());
    htmlElement.style.setProperty('--transform-origin-x', `${transformOriginX}%`);
    htmlElement.style.setProperty('--transform-origin-y', `${transformOriginY}%`);
    
    // Add dynamic shadow based on mouse position
    const shadowX = mouseX * 20;
    const shadowY = mouseY * 20;
    const shadowBlur = 30 + Math.abs(mouseX + mouseY) * 10;
    htmlElement.style.setProperty('--shadow-x', `${shadowX}px`);
    htmlElement.style.setProperty('--shadow-y', `${shadowY}px`);
    htmlElement.style.setProperty('--shadow-blur', `${shadowBlur}px`);
  }

  onMouseLeave(element: EventTarget | null) {
    if (!element) return;
    const htmlElement = element as HTMLElement;
    
    // Smooth reset to default values
    htmlElement.style.setProperty('--mouse-x', '50%');
    htmlElement.style.setProperty('--mouse-y', '50%');
    htmlElement.style.setProperty('--rotate-x', '0deg');
    htmlElement.style.setProperty('--rotate-y', '0deg');
    htmlElement.style.setProperty('--scale', '1');
    htmlElement.style.setProperty('--glow-intensity', '0');
    htmlElement.style.setProperty('--transform-origin-x', '50%');
    htmlElement.style.setProperty('--transform-origin-y', '50%');
    htmlElement.style.setProperty('--shadow-x', '0px');
    htmlElement.style.setProperty('--shadow-y', '0px');
    htmlElement.style.setProperty('--shadow-blur', '0px');
  }

  scrollToContact() {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
} 