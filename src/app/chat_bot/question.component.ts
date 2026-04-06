import { Component } from '@angular/core';

@Component({
  selector: 'app-question',
  templateUrl: './question.component.html',
  styleUrls: ['./question.component.css']
})
export class QuestionComponent {
  questions = [
    { question: 'Who are eligible for health insurance policy?', answer: 'Eligibility for health insurance policy depends on various factors such as age, medical history, occupation, etc. Please contact your insurance provider for more information.', expanded: false },
    { question: 'Which health insurance plan can be issued by women?', answer: 'Eligibility for health insurance policy depends on various factors such as age, medical history, occupation, etc. Please contact your insurance provider for more information.', expanded: false },
    { question: 'Are children covered in health insurance?', answer: 'Eligibility for health insurance policy depends on various factors such as age, medical history, occupation, etc. Please contact your insurance provider for more information.', expanded: false },
    { question: 'What plans  parents cover in health insurance?', answer: 'Eligibility for health insurance policy depends on various factors such as age, medical history, occupation, etc. Please contact your insurance provider for more information.', expanded: false },
    { question: 'How can I renew my health insurance?', answer: 'Eligibility for health insurance policy depends on various factors such as age, medical history, occupation, etc. Please contact your insurance provider for more information.', expanded: false }
  ];

  toggleAnswer(question: any) {
    question.expanded = !question.expanded;
  }
}
