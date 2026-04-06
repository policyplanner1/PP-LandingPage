import { Component } from '@angular/core';

@Component({
  selector: 'app-join-us-posp',
  templateUrl: './join-us-posp.component.html',
  styleUrls: ['./join-us-posp.component.css']
})
export class JoinUsPospComponent {
  isPopupOpen = false;

  togglePopup() {
    this.isPopupOpen = !this.isPopupOpen;
  }
}
