import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ourpartnerscards',
  templateUrl: './ourpartnerscards.component.html',
  styleUrls: ['./ourpartnerscards.component.css']
})
export class OurpartnerscardsComponent implements OnInit {

  activeTab: string = 'life'; 
  containt: string = 'life'; 
   
first_number = 0;
second_number = 0;
third_number = 0;
fourth_number = 0;
five_number = 0;
six_number = 0;

constructor() { }

ngOnInit(): void {
  this.incrementNumbers();
}

incrementNumbers() {
  const totalDuration = 2000; // total duration for both counters to complete in milliseconds
  const steps = 200; // number of steps for the counters (200 to match the logic of target/200 in your initial code)

  const incrementDuration = totalDuration / steps; // interval for all counters

  const incrementValue1 = 100 / steps; // increment value for the first and fourth counters
  const incrementValue2 = 1000 / steps; // increment value for the second and fifth counters
  const incrementValue3 = 100000 / steps; // increment value for the third and sixth counters

  const interval = setInterval(() => {
    if (this.first_number < 1000) {
      this.first_number = Math.min(this.first_number + incrementValue1, 100);
    }
    if (this.second_number < 1000) {
      this.second_number = Math.min(this.second_number + incrementValue2, 1000);
    }
    if (this.third_number < 100000) {
      this.third_number = Math.min(this.third_number + incrementValue3, 100000);
    }
    if (this.fourth_number < 100) {
      this.fourth_number = Math.min(this.fourth_number + incrementValue1, 100);
    }
    if (this.five_number < 1000) {
      this.five_number = Math.min(this.five_number + incrementValue2, 1000);
    }
    if (this.six_number < 100000) {
      this.six_number = Math.min(this.six_number + incrementValue3, 100000);
    }
    if (this.first_number >= 100 && this.second_number >= 1000 && this.third_number >= 100000 &&
        this.fourth_number >= 100 && this.five_number >= 1000 && this.six_number >= 100000) {
      clearInterval(interval);
    }
  }, incrementDuration);
}

  switchTab(tab: string) {
    this.activeTab = tab;
    this.containt = tab;
  }

  
}
