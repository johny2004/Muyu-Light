import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-simulator',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './simulator.component.html',
  styleUrl: './simulator.component.css'
})
export class SimulatorComponent implements OnInit {
  // Parámetros del sistema
  systemPower: number = 5;
  costPerKw: number = 1700;
  monthlyConsumption: number = 300;
  electricRate: number = 0.15;

  // Parámetros de financiamiento
  paymentType: string = 'cash';
  downPayment: number = 20;
  loanTerm: number = 10;
  interestRate: number = 8.5;

  // Resultados calculados
  systemCost: number = 0;
  totalInvestment: number = 0;
  downPaymentAmount: number = 0;
  monthlyPayment: number = 0;
  totalPayments: number = 0;
  totalInterest: number = 0;
  monthlySavings: number = 0;
  paybackPeriod: number = 0;
  roi: number = 0;
  co2Avoided: number = 0;
  treesEquivalent: number = 0;

  ngOnInit() {
    this.calculateResults();
  }

  calculateResults() {
    // Calcular costo del sistema
    this.systemCost = this.systemPower * this.costPerKw;
    
    // Calcular generación y ahorro mensual (estimación simplificada)
    const monthlyGeneration = this.systemPower * 4.5 * 30; // 4.5 kWh/kW/día promedio
    const energyOffset = Math.min(monthlyGeneration, this.monthlyConsumption);
    this.monthlySavings = energyOffset * this.electricRate;

    // Calcular parámetros de financiamiento
    if (this.paymentType === 'cash') {
      this.totalInvestment = this.systemCost;
      this.downPaymentAmount = this.systemCost;
      this.monthlyPayment = 0;
      this.totalPayments = this.systemCost;
      this.totalInterest = 0;
    } else {
      this.downPaymentAmount = this.systemCost * (this.downPayment / 100);
      const loanAmount = this.systemCost - this.downPaymentAmount;
      
      const monthlyRate = this.interestRate / 100 / 12;
      const numPayments = this.loanTerm * 12;
      
      this.monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
                           (Math.pow(1 + monthlyRate, numPayments) - 1);
      
      this.totalPayments = this.downPaymentAmount + (this.monthlyPayment * numPayments);
      this.totalInterest = this.totalPayments - this.systemCost;
      this.totalInvestment = this.downPaymentAmount;
    }

    // Calcular tiempo de retorno
    if (this.paymentType === 'cash') {
      this.paybackPeriod = Math.round((this.systemCost / (this.monthlySavings * 12)) * 10) / 10;
    } else {
      const netMonthlySaving = this.monthlySavings - this.monthlyPayment;
      if (netMonthlySaving > 0) {
        this.paybackPeriod = Math.round((this.downPaymentAmount / (netMonthlySaving * 12)) * 10) / 10;
      } else {
        this.paybackPeriod = this.loanTerm + Math.round((this.downPaymentAmount / (this.monthlySavings * 12)) * 10) / 10;
      }
    }

    // Calcular ROI a 20 años
    const totalSavings20Years = this.monthlySavings * 12 * 20;
    this.roi = Math.round(((totalSavings20Years - this.totalPayments) / this.totalPayments) * 100);

    // Calcular impacto ambiental
    this.co2Avoided = Math.round(this.systemPower * 4.5 * 365 * 20 * 0.0007 * 10) / 10; // Factor CO2 para Ecuador
    this.treesEquivalent = Math.round(this.co2Avoided * 16); // 1 ton CO2 = ~16 árboles
  }

  calculateMonthlyPayment(years: number): number {
    const loanAmount = this.systemCost * 0.8; // 20% inicial
    const monthlyRate = 8.5 / 100 / 12;
    const numPayments = years * 12;
    
    return (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
           (Math.pow(1 + monthlyRate, numPayments) - 1);
  }

  calculatePayback(scenario: string): number {
    let payback = 0;
    switch (scenario) {
      case 'cash':
        payback = this.systemCost / (this.monthlySavings * 12);
        break;
      case 'credit-10':
        const monthly10 = this.calculateMonthlyPayment(10);
        const net10 = this.monthlySavings - monthly10;
        payback = net10 > 0 ? (this.systemCost * 0.2) / (net10 * 12) : 10 + (this.systemCost * 0.2) / (this.monthlySavings * 12);
        break;
      case 'credit-15':
        const monthly15 = this.calculateMonthlyPayment(15);
        const net15 = this.monthlySavings - monthly15;
        payback = net15 > 0 ? (this.systemCost * 0.15) / (net15 * 12) : 15 + (this.systemCost * 0.15) / (this.monthlySavings * 12);
        break;
    }
    return Math.round(payback * 10) / 10;
  }

  formatNumber(value: number): string {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  }

  downloadReport() {
    // Implementación futura del reporte PDF
    alert('Funcionalidad de descarga disponible próximamente');
  }
}
