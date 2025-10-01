import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDividerModule } from '@angular/material/divider';

interface FinancingOption {
  id: string;
  bankName: string;
  interestRate: number;
  minAmount: number;
  maxAmount: number;
  minTerm: number;
  maxTerm: number;
  commission: number;
  requirements: string[];
  color: string;
}

@Component({
  selector: 'app-credit-application',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDividerModule
  ],
  templateUrl: './credit-application.component.html',
  styleUrl: './credit-application.component.css'
})
export class CreditApplicationComponent {
  personalInfoForm: FormGroup;
  financialInfoForm: FormGroup;
  projectInfoForm: FormGroup;
  documentForm: FormGroup;

  selectedFinancing: string = '';
  
  financingOptions: FinancingOption[] = [
    {
      id: 'banco-solar-verde',
      bankName: 'Banco Solar Verde',
      interestRate: 8.5,
      minAmount: 5000,
      maxAmount: 100000,
      minTerm: 12,
      maxTerm: 120,
      commission: 250,
      requirements: [
        'Ingresos mínimos de $30,000 anuales',
        'Historial crediticio limpio',
        'Comprobante de domicilio',
        'Identificación oficial'
      ],
      color: '#4CAF50'
    },
    {
      id: 'ecofinance-bank',
      bankName: 'EcoFinance Bank',
      interestRate: 9.2,
      minAmount: 3000,
      maxAmount: 75000,
      minTerm: 6,
      maxTerm: 96,
      commission: 200,
      requirements: [
        'Ingresos mínimos de $25,000 anuales',
        'Antigüedad laboral mínima 1 año',
        'Estados de cuenta bancarios',
        'Referencias personales'
      ],
      color: '#2196F3'
    }
  ];

  constructor(private fb: FormBuilder) {
    this.personalInfoForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      birthDate: ['', Validators.required],
      idNumber: ['', [Validators.required, Validators.minLength(8)]],
      maritalStatus: ['', Validators.required]
    });

    this.financialInfoForm = this.fb.group({
      monthlyIncome: ['', [Validators.required, Validators.min(1)]],
      employmentType: ['', Validators.required],
      companyName: ['', Validators.required],
      jobTitle: ['', Validators.required],
      workExperience: ['', [Validators.required, Validators.min(1)]],
      additionalIncome: [''],
      monthlyExpenses: ['', [Validators.required, Validators.min(0)]]
    });

    this.projectInfoForm = this.fb.group({
      projectType: ['', Validators.required],
      propertyType: ['', Validators.required],
      propertyOwnership: ['', Validators.required],
      estimatedCost: ['', [Validators.required, Validators.min(1)]],
      requestedAmount: ['', [Validators.required, Validators.min(1)]],
      preferredTerm: ['', Validators.required],
      installationAddress: ['', Validators.required]
    });

    this.documentForm = this.fb.group({
      termsAccepted: [false, Validators.requiredTrue],
      privacyAccepted: [false, Validators.requiredTrue],
      marketingAccepted: [false]
    });
  }

  selectFinancing(optionId: string) {
    this.selectedFinancing = optionId;
  }

  getSelectedFinancingOption(): FinancingOption | undefined {
    return this.financingOptions.find(option => option.id === this.selectedFinancing);
  }

  calculateEstimatedPayment(): number {
    const selectedOption = this.getSelectedFinancingOption();
    const requestedAmount = this.projectInfoForm.get('requestedAmount')?.value;
    const term = this.projectInfoForm.get('preferredTerm')?.value;
    
    if (!selectedOption || !requestedAmount || !term) return 0;
    
    const monthlyRate = selectedOption.interestRate / 100 / 12;
    const payment = (requestedAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) / 
                   (Math.pow(1 + monthlyRate, term) - 1);
    
    return payment;
  }

  onSubmitApplication() {
    if (this.isFormValid()) {
      // Aquí se enviaría la solicitud
      console.log('Solicitud enviada:', {
        personalInfo: this.personalInfoForm.value,
        financialInfo: this.financialInfoForm.value,
        projectInfo: this.projectInfoForm.value,
        documents: this.documentForm.value,
        selectedFinancing: this.selectedFinancing
      });
      
      // Mostrar mensaje de éxito o redirigir
      alert('¡Solicitud enviada exitosamente! Te contactaremos pronto.');
    }
  }

  isFormValid(): boolean {
    return this.personalInfoForm.valid && 
           this.financialInfoForm.valid && 
           this.projectInfoForm.valid && 
           this.documentForm.valid &&
           this.selectedFinancing !== '';
  }
}
