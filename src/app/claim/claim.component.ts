import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-claim',
  templateUrl: './claim.component.html',
  styleUrls: ['./claim.component.css']
})
export class ClaimComponent implements OnInit {
  sliderTexts: string[] = [
    'Get Claim Support in 48 Hours — Guaranteed!',
    'Facing Claim Rejection? We Help You Fight Back!',
    'Free Consultation for Delayed or Rejected Insurance Claims!',
    'Your Trusted Partner in Health & Life Claim Disputes!',
    '90% Success Rate in Resolving Claim Disputes — Act Now!',
    'Simplify Your Insurance Claim Process with Expert Guidance!',
    'Claim Denied? Let Our Experts Turn It Around!',
    'We Recover What’s Rightfully Yours — No Hidden Charges!'
  ];
  

  currentSlide: number = 0;

  constructor() { }

  ngOnInit(): void {
    setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.sliderTexts.length;
    }, 5000); // 5 seconds interval
  }
}
