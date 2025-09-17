import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  isMenuOpen = false;
  isNavbarHidden = false;
  isScrolled = true;
  scrollProgress = 0;
  lastScrollY = 0;
  scrollThreshold = 100;
  navbarOpacity = 0;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.setupScrollListener();
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      this.removeScrollListener();
    }
  }

  setupScrollListener() {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Update scroll progress
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      this.scrollProgress = (currentScrollY / scrollHeight) * 100;
      
      // Calculate navbar opacity based on scroll position
      const maxScrollForOpacity = 200; // Start showing background after 200px
      this.navbarOpacity = Math.min(currentScrollY / maxScrollForOpacity, 1);
      
      // Check if scrolled
      this.isScrolled = currentScrollY > 50;
      
      // Hide/show navbar based on scroll direction
      if (currentScrollY > this.scrollThreshold) {
        if (currentScrollY > this.lastScrollY) {
          // Scrolling down - hide navbar
          this.isNavbarHidden = true;
        } else {
          // Scrolling up - show navbar
          this.isNavbarHidden = false;
        }
      } else {
        // At top - always show navbar
        this.isNavbarHidden = false;
      }
      
      this.lastScrollY = currentScrollY;
      
      // Update navbar background opacity
      this.updateNavbarBackground();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Store reference for cleanup
    (window as any)._navbarScrollHandler = handleScroll;
  }

  removeScrollListener() {
    if (typeof window === 'undefined') return;
    
    if ((window as any)._navbarScrollHandler) {
      window.removeEventListener('scroll', (window as any)._navbarScrollHandler);
    }
  }

  updateNavbarBackground() {
    if (typeof document === 'undefined') return;
    
    const navbar = document.querySelector('.navbar') as HTMLElement;
    if (navbar) {
      const backgroundOpacity = this.navbarOpacity * 0.95; // Max opacity of 0.95
      const backdropBlur = this.navbarOpacity * 20; // Max blur of 20px
      const borderOpacity = this.navbarOpacity * 0.2; // Max border opacity of 0.2
      
      navbar.style.background = `rgba(115, 135, 202, ${backgroundOpacity})`;
      navbar.style.backdropFilter = `blur(${backdropBlur}px)`;
      navbar.style.borderBottom = `1px solid rgba(1, 171, 202, ${borderOpacity})`;
      
      // Add box shadow when scrolled
      if (this.isScrolled) {
        navbar.style.boxShadow = `0 4px 20px rgba(0, 0, 0, ${this.navbarOpacity * 0.3})`;
      } else {
        navbar.style.boxShadow = 'none';
      }
    }
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    
    // Prevent body scroll when menu is open
    if (this.isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeMenu() {
    this.isMenuOpen = false;
    document.body.style.overflow = '';
  }

  scrollToContact() {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
