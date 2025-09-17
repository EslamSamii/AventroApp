import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-statistics',
  imports: [CommonModule],
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss']
})
export class StatisticsComponent {
  @ViewChild('statistics') statistics!: ElementRef;
  public professionalsCount = 0;
  public rolesCount = 0;
  public hiresCount = 0;
  private _isAnimated = false;
  private _interval: any;
  @HostListener('window:scroll', ['$event'])
  onScroll() {
    if(this._isAnimated) return;
    if(this.statistics.nativeElement.getBoundingClientRect().top - window.scrollY < 0) {
      this._isAnimated = true;
      this._interval = setInterval(() => {
        if(this.professionalsCount >= 3400 && this.rolesCount >= 83 && this.hiresCount >= 543) {
          this.professionalsCount = 3400;
          this.rolesCount = 83;
          this.hiresCount = 543;
          clearInterval(this._interval);
          return;
        }
        if(this.professionalsCount < 3400) {
          this.professionalsCount += 20;
        }
        if(this.rolesCount < 83) {
          this.rolesCount += 1;
        }
        if(this.hiresCount < 543) {
          this.hiresCount += 3;
        }
      }, 15);
    }
  }

  ngOnDestroy() {
    clearInterval(this._interval);
  }

}
