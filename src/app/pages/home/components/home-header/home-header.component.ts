import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-home-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home-header.component.html',
  styleUrls: ['./home-header.component.scss']
})
export class HomeHeaderComponent implements OnInit, OnDestroy {
  // Typing animation properties
  currentText = '';
  currentIndex = 0;
  isDeleting = false;
  typingSpeed = 100;
  deletingSpeed = 50;
  pauseTime = 2000;
  
  // Words/phrases to cycle through
  words = [
    'Leading Digital Agency',
    'Web Development Experts',
    'Mobile App Specialists',
    'UI/UX Design Masters',
    'Digital Transformation',
    'Innovation Partners',
    'Growth Accelerators',
    'Technology Leaders'
  ];

  private typingInterval: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.startTypingAnimation();
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      this.stopTypingAnimation();
    }
  }

  startTypingAnimation() {
    this.typeText();
  }

  stopTypingAnimation() {
    if (this.typingInterval) {
      clearTimeout(this.typingInterval);
    }
  }

  typeText() {
    const currentWord = this.words[this.currentIndex];
    
    if (this.isDeleting) {
      // Deleting text
      this.currentText = currentWord.substring(0, this.currentText.length - 1);
      this.typingSpeed = this.deletingSpeed;
    } else {
      // Typing text
      this.currentText = currentWord.substring(0, this.currentText.length + 1);
      this.typingSpeed = 100;
    }

    if (!this.isDeleting && this.currentText === currentWord) {
      // Word is complete, pause then start deleting
      this.typingSpeed = this.pauseTime;
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentText === '') {
      // Word is deleted, move to next word
      this.isDeleting = false;
      this.currentIndex = (this.currentIndex + 1) % this.words.length;
      this.typingSpeed = 500; // Pause before typing next word
    }

    this.typingInterval = setTimeout(() => {
      this.typeText();
    }, this.typingSpeed);
  }
}
