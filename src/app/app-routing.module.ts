import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import all your components
import { DummyComponent } from './dummy/dummy.component';
import { HeaderComponent } from './header/header.component';
import { DiscoverTheBestComponent } from './discover-the-best/discover-the-best.component';
import { HowWeTakeCareComponent } from './how-we-take-care/how-we-take-care.component';
import { JoinUsPospComponent } from './join-us-posp/join-us-posp.component';
import { QuestionsComponent } from './questions/questions.component';
import { WhatAppComponent } from './what-app/what-app.component';
import { FooterComponent } from './footer/footer.component';
import { SignInlogInComponent } from './sign-inlog-in/sign-inlog-in.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { OurpartnerscardsComponent } from './ourpartnerscards/ourpartnerscards.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { TermsComponent } from './pages/terms/terms.component';
import { PrivacyComponent } from './pages/privacy/privacy.component';

const routes: Routes = [
  { path: '', component: DummyComponent }, // 👈 make '' show DummyComponent
  { path: 'login', component: SignInlogInComponent },
  { path: 'terms', component: TermsComponent  },
  { path: 'privacy', component: PrivacyComponent },
  { path: 'header', component: HeaderComponent },
  { path: 'discover', component: DiscoverTheBestComponent },
  { path: 'partners', component: OurpartnerscardsComponent },
  { path: 'care', component: HowWeTakeCareComponent },
  { path: 'about', component: AboutusComponent },
  { path: 'join-posp', component: JoinUsPospComponent },
  { path: 'questions', component: QuestionsComponent },
  { path: 'whatsapp', component: WhatAppComponent },
  { path: 'footer', component: FooterComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: '**', redirectTo: '' } // fallback to root if unknown route
];



@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })], 
  exports: [RouterModule]
})
export class AppRoutingModule { }
