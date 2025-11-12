import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartPrePaymentComponent } from './part-pre-payment.component';

describe('PartPrePaymentComponent', () => {
  let component: PartPrePaymentComponent;
  let fixture: ComponentFixture<PartPrePaymentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PartPrePaymentComponent]
    });
    fixture = TestBed.createComponent(PartPrePaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
