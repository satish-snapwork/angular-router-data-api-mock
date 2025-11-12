import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissedEmiComponent } from './missed-emi.component';

describe('MissedEmiComponent', () => {
  let component: MissedEmiComponent;
  let fixture: ComponentFixture<MissedEmiComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MissedEmiComponent]
    });
    fixture = TestBed.createComponent(MissedEmiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
