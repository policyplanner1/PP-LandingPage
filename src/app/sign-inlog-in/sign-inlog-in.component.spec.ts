import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignInlogInComponent } from './sign-inlog-in.component';

describe('SignInlogInComponent', () => {
  let component: SignInlogInComponent;
  let fixture: ComponentFixture<SignInlogInComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SignInlogInComponent]
    });
    fixture = TestBed.createComponent(SignInlogInComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
