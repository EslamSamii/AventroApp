import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ProjectType {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  link?: string;
}

@Component({
  selector: 'app-our-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './our-projects.component.html',
  styleUrls: ['./our-projects.component.scss']
})
export class OurProjectsComponent implements OnInit {
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Web Applications', 'Mobile Applications', 'Intelligent Solutions', 'Successfull Projects'];

  projectTypes: ProjectType[] = [
    {
      id: 'web',
      title: 'Web Development',
      category: 'Web Applications',
      description: 'Custom web applications built with modern technologies and best practices for optimal performance and user experience.',
      image: 'assets/images/web-development.jpg',
      technologies: ['React', 'Angular', 'Node.js', 'TypeScript'],
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Modern UI/UX']
    },
    {
      id: 'mobile',
      title: 'Mobile Development',
      category: 'Mobile Applications',
      description: 'Native and cross-platform mobile applications that deliver exceptional user experiences across all devices.',
      image: 'assets/images/mobile-development.jpg',
      technologies: ['React Native', 'Flutter', 'iOS', 'Android'],
      features: ['Cross Platform', 'Native Performance', 'Offline Support', 'Push Notifications']
    },
    {
      id: 'ai',
      title: 'Data Science & AI',
      category: 'Intelligent Solutions',
      description: 'Advanced AI and machine learning solutions that transform data into actionable insights and automation.',
      image: 'assets/images/ai.png',
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'AWS'],
      features: ['Predictive Analytics', 'AI applications', 'Computer Vision', 'NLP - LLMs transformers']
    },
    {
      id: 'glama',
      title: 'Glama',
      category: 'Successfull Projects',
      description: 'A comprehensive e-commerce platform with advanced features and seamless user experience.',
      image: 'assets/images/glama.png',
      technologies: ['Angular', 'Airtable'],
      features: ['E-commerce', 'Payment Gateway', 'Inventory Management', 'Analytics Dashboard'],
      link: 'https://glamaapp.com'
    },
    {
      id: 'stgc',
      title: 'STGC',
      category: 'Successfull Projects',
      description: 'Enterprise resource planning system designed for modern businesses with scalable architecture.',
      image: 'assets/images/STGC.png',
      technologies: ['Angular', 'Airtable', 'Docker'],
      features: ['ERP System', 'Multi-tenant', 'Real-time Sync', 'Advanced Reporting'],
      link: 'https://stgc.global'
    },
    {
      id: 'Scenturion',
      title: 'Scenturion',
      category: 'Successfull Projects',
      description: "Scenturion fragrance oils are of the highest quality. They're completely undiluted and of the highest possible concentration to give the utmost longevity",
      image: 'assets/images/scenturion.png',
      technologies: ['Angular', 'Airtable', 'Docker'],
      features: ['ERP System', 'Multi-tenant', 'Real-time Sync', 'Advanced Reporting'],
      link: 'https://www.scenturion.co.uk/'
    },
  ];

  filteredProjectTypes: ProjectType[] = this.projectTypes;

  ngOnInit(): void {
    this.filterProjects();
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.filterProjects();
  }

  filterProjects(): void {
    if (this.selectedCategory === 'All') {
      this.filteredProjectTypes = this.projectTypes.filter(project => project.category !== 'Successfull Projects');
    } else {
      this.filteredProjectTypes = this.projectTypes.filter(project => 
        project.category === this.selectedCategory
      );
    }
  }

  openProject(link?: string): void {
    if (link) {
      window.open(link, '_blank');
    }
  }
}
