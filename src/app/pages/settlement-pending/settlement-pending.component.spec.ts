import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SettlementPendingComponent } from './settlement-pending.component';

describe('SettlementPendingComponent', () => {
  let component: SettlementPendingComponent;
  let fixture: ComponentFixture<SettlementPendingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SettlementPendingComponent]
    });
    fixture = TestBed.createComponent(SettlementPendingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
