import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InstallerDashboardComponent } from './installer-dashboard.component';

describe('InstallerDashboardComponent', () => {
  let component: InstallerDashboardComponent;
  let fixture: ComponentFixture<InstallerDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InstallerDashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InstallerDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
