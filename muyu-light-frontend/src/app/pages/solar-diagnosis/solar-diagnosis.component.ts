import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-solar-diagnosis',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './solar-diagnosis.component.html',
  styleUrl: './solar-diagnosis.component.css'
})
export class SolarDiagnosisComponent implements OnInit {
  locationForm!: FormGroup;
  consumptionForm!: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.locationForm = this.formBuilder.group({
      address: ['', Validators.required],
      city: ['', Validators.required],
      province: ['', Validators.required]
    });

    this.consumptionForm = this.formBuilder.group({
      monthlyConsumption: ['', [Validators.required, Validators.min(1)]],
      monthlyBill: ['', [Validators.required, Validators.min(1)]],
      propertyType: ['', Validators.required],
      roofArea: ['', [Validators.required, Validators.min(1)]]
    });
  }
}
