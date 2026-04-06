import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatAppComponent } from './what-app.component';

describe('WhatAppComponent', () => {
  let component: WhatAppComponent;
  let fixture: ComponentFixture<WhatAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WhatAppComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhatAppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
