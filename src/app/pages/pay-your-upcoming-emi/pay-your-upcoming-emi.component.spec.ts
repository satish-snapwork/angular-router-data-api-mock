import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PayYourUpcomingEmiComponent } from './pay-your-upcoming-emi.component';

describe('PayYourUpcomingEmiComponent', () => {
  let component: PayYourUpcomingEmiComponent;
  let fixture: ComponentFixture<PayYourUpcomingEmiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PayYourUpcomingEmiComponent]
    });
    fixture = TestBed.createComponent(PayYourUpcomingEmiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
