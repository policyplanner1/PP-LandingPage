import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { JoinUsPospComponent } from './join-us-posp/join-us-posp.component';
import { FooterComponent } from './footer/footer.component';
import { DiscoverTheBestComponent } from './discover-the-best/discover-the-best.component';
import { HowWeTakeCareComponent } from './how-we-take-care/how-we-take-care.component';
import { QuestionsComponent } from './questions/questions.component';
import { HeaderComponent } from './header/header.component';
import { OurpartnerscardsComponent } from './ourpartnerscards/ourpartnerscards.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { CounterComponent } from './counter/counter.component';
import{WhatAppComponent} from './what-app/what-app.component';
import { DummyComponent } from './dummy/dummy.component';
import { SignInlogInComponent } from './sign-inlog-in/sign-inlog-in.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ClaimComponent } from './claim/claim.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { TermsComponent } from './pages/terms/terms.component';
import { PrivacyComponent } from './pages/privacy/privacy.component';

@NgModule({
  declarations: [
    AppComponent,
    JoinUsPospComponent,
    FooterComponent,
    DiscoverTheBestComponent,
    HowWeTakeCareComponent,
    QuestionsComponent,
    HeaderComponent,
    OurpartnerscardsComponent,
    AboutusComponent,
    CounterComponent,
    WhatAppComponent,
    DummyComponent,
    SignInlogInComponent,
    ClaimComponent,
    ForgotPasswordComponent,
    TermsComponent,
    PrivacyComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
