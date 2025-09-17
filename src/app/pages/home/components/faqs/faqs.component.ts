import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { trigger, state, style, transition, animate } from '@angular/animations';

interface FAQItem {
  question: string;
  answer: string;
  isExpanded: boolean;
  category: string;
  helpful?: boolean;
  notHelpful?: boolean;
}

interface Category {
  id: string;
  name: string;
  icon: string;
}

@Component({
  selector: 'app-faqs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './faqs.component.html',
  styleUrls: ['./faqs.component.scss'],
  animations: [
    trigger('expandCollapse', [
      state('collapsed', style({
        height: '0px',
        opacity: '0',
        overflow: 'hidden'
      })),
      state('expanded', style({
        height: '*',
        opacity: '1',
        overflow: 'hidden'
      })),
      transition('collapsed <=> expanded', [
        animate('300ms ease-in-out')
      ])
    ]),
    trigger('rotateIcon', [
      state('collapsed', style({
        transform: 'rotate(0deg)'
      })),
      state('expanded', style({
        transform: 'rotate(180deg)'
      })),
      transition('collapsed <=> expanded', [
        animate('300ms ease-in-out')
      ])
    ]),
    trigger('faqAnimation', [
      state('collapsed', style({
        opacity: '0.8',
        transform: 'translateY(10px)'
      })),
      state('expanded', style({
        opacity: '1',
        transform: 'translateY(0)'
      })),
      transition('collapsed <=> expanded', [
        animate('400ms ease-in-out')
      ])
    ])
  ]
})
export class FaqsComponent {
  selectedCategory: string = 'all';
  
  categories: Category[] = [
    {
      id: 'all',
      name: 'All Questions',
      icon: '<path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'getting-started',
      name: 'Getting Started',
      icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'pricing',
      name: 'Pricing & Plans',
      icon: '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      id: 'technical',
      name: 'Technical',
      icon: '<path d="M9.75 17L9 20L8 17H5L7.5 14L6 11L9 12.5L12 11L10.5 14L13 17H10L9 20L8.25 17Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    }
  ];

  faqs: FAQItem[] = [
    {
      question: 'How quickly can I get started with Aventro?',
      answer: 'You can get started within 24-48 hours! Our streamlined onboarding process includes project scoping, developer matching, and team setup. We ensure you have everything you need to begin your project immediately.',
      isExpanded: false,
      category: 'getting-started'
    },
    {
      question: 'Can I scale my team up or down as needed?',
      answer: 'Absolutely! Aventro offers flexible team scaling. You can start with a single developer and scale to entire teams instantly. Add or remove resources based on your project needs without any long-term commitments.',
      isExpanded: false,
      category: 'getting-started'
    },
    {
      question: 'What is your pricing structure?',
      answer: 'We offer transparent, upfront pricing with detailed breakdowns. There are no hidden fees or surprises - just honest, competitive rates. You\'ll know exactly what you\'re paying for before we start.',
      isExpanded: false,
      category: 'pricing'
    },
    {
      question: 'Do you provide project management support?',
      answer: 'Yes! Every project comes with dedicated project managers who ensure smooth communication, timely delivery, and quality assurance. They act as your bridge between your vision and our development team.',
      isExpanded: false,
      category: 'getting-started'
    },
  ];

  get filteredFaqs(): FAQItem[] {
    if (this.selectedCategory === 'all') {
      return this.faqs;
    }
    return this.faqs.filter(faq => faq.category === this.selectedCategory);
  }

  selectCategory(categoryId: string): void {
    this.selectedCategory = categoryId;
    // Close all expanded FAQs when changing categories
    this.faqs.forEach(faq => faq.isExpanded = false);
  }

  toggleFAQ(faq: FAQItem): void {
    faq.isExpanded = !faq.isExpanded;
  }

  markHelpful(faq: FAQItem): void {
    faq.helpful = true;
    faq.notHelpful = false;
    // Here you could send analytics or feedback to your backend
  }

  markNotHelpful(faq: FAQItem): void {
    faq.notHelpful = true;
    faq.helpful = false;
    // Here you could send analytics or feedback to your backend
  }

  openLiveChat(): void {
    // Implement live chat functionality
    console.log('Opening live chat...');
    // You could integrate with Intercom, Zendesk, or any other chat service
  }

  scrollToContact() {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
} 