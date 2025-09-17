import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Testimonial {
  name: string;
  position: string;
  image: string;
  quote: string;
  rating: number;
}

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent {
  testimonials: Testimonial[] = [
    {
      name: 'AbdulAziz Al Moqbe',
      position: 'GEO Tech',
      image: 'assets/images/testimonial-section/AbdulAziz-Al-Moqbe.png',
      quote: '"Thanks to aventro’s CTO-as-a-Service, we’ve scaled our tech operations faster than we imagined possible."',
      rating: 5
    },
    {
      name: 'AbdelRahman El Shawa',
      position: 'Elham',
      image: 'assets/images/testimonial-section/AbdelRahman-El-Shaea.png',
      quote: '"aventro provided us with the right talent at the right time. Their process was seamless, and the results were beyond our expectations."',
      rating: 5
    },
    {
      name: 'AbdulAziz Al Moqbe',
      position: 'GEO Tech',
      image: 'assets/images/testimonial-section/AbdulAziz-Al-Moqbe2.png',
      quote: '"Thanks to aventro’s CTO-as-a-Service, we’ve scaled our tech operations faster than we imagined possible."',
      rating: 5
    }
  ];
}
