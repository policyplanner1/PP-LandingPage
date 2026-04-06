// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-aboutus',
//   templateUrl: './aboutus.component.html',
//   styleUrls: ['./aboutus.component.css']
// })
// export class AboutusComponent {

// }
import { Component, HostListener, ElementRef, ViewChild, AfterViewInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-aboutus',
  templateUrl: './aboutus.component.html',
  styleUrls: ['./aboutus.component.css']
})
export class AboutusComponent implements AfterViewInit {
  currentSlide = 0;
  isMobile: boolean = false;
  divHeight: number = 0;

  @ViewChild('myDivFist') myDivFist!: ElementRef;
  @ViewChild('myDisSecond') myDisSecond!: ElementRef;
  @ViewChild('myDisThird') myDisThird!: ElementRef;

  constructor(private cdr: ChangeDetectorRef) {
    this.checkScreenWidth();
  }
  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.checkScreenWidth();
    this.updateDivHeight(); // Update the height on resize
  }

  ngAfterViewInit(): void {
    this.updateDivHeight(); // Ensure height is set after view initialization
  }

  checkScreenWidth(): void {
    this.isMobile = window.innerWidth < 768;
  }

  nextSlide() {
    if (this.currentSlide < 3) {
      this.currentSlide++;
      this.updateDivHeight(); // Update height when the slide changes

      // Manually trigger change detection
      this.cdr.detectChanges();
    }
  }

  updateDivHeight(): void {
    switch (this.currentSlide) {
      case 0:
        this.divHeight = this.myDivFist.nativeElement.offsetHeight || 0;
        break;
      case 1:
        this.divHeight = this.myDisSecond.nativeElement.offsetHeight || 0;
        break;
      case 2:
        this.divHeight = this.myDisThird.nativeElement.offsetHeight || 0;
        break;
      default:
        this.divHeight = this.myDivFist.nativeElement.offsetHeight || 0;
    }
    console.log('Div height:', this.divHeight);
  }
}
