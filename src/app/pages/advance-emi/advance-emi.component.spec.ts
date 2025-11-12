import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdvanceEMIComponent } from './advance-emi.component';

describe('AdvanceEMIComponent', () => {
  let component: AdvanceEMIComponent;
  let fixture: ComponentFixture<AdvanceEMIComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdvanceEMIComponent]
    });
    fixture = TestBed.createComponent(AdvanceEMIComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
