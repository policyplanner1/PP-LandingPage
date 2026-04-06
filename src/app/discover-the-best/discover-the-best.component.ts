import { Component, ElementRef, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-discover-the-best',
  templateUrl: './discover-the-best.component.html',
  styleUrls: ['./discover-the-best.component.css']
})
export class DiscoverTheBestComponent {

  constructor(private renderer: Renderer2, private el: ElementRef) {}

  showMore1: boolean = false;
  showMore2: boolean = false;
  showMore3: boolean = false;

  toggleShowMore(sectionNumber: number) {
    if (sectionNumber === 1) {
      this.showMore1 = !this.showMore1;
      const element = this.el.nativeElement.querySelectorAll('.card_show')[0];
      this.showMore1 ? this.renderer.addClass(element, 'active-class') : this.renderer.removeClass(element, 'active-class');
    } else if (sectionNumber === 2) {
      this.showMore2 = !this.showMore2;
      const element = this.el.nativeElement.querySelectorAll('.card_show')[1];
      this.showMore2 ? this.renderer.addClass(element, 'active-class') : this.renderer.removeClass(element, 'active-class');
    } else if (sectionNumber === 3) {
      this.showMore3 = !this.showMore3;
      const element = this.el.nativeElement.querySelectorAll('.card_show')[2];
      this.showMore3 ? this.renderer.addClass(element, 'active-class') : this.renderer.removeClass(element, 'active-class');
    }
  }
}
