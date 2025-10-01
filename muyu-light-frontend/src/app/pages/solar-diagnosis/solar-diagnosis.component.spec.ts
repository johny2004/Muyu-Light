import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolarDiagnosisComponent } from './solar-diagnosis.component';

describe('SolarDiagnosisComponent', () => {
  let component: SolarDiagnosisComponent;
  let fixture: ComponentFixture<SolarDiagnosisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolarDiagnosisComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SolarDiagnosisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
