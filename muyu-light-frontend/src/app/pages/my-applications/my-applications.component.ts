import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTabsModule } from '@angular/material/tabs';

interface Application {
  id: string;
  date: Date;
  bankName: string;
  requestedAmount: number;
  status: 'pending' | 'approved' | 'rejected' | 'in-review' | 'documentation';
  projectType: string;
  interestRate?: number;
  term?: number;
  nextSteps?: string[];
}

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatTableModule,
    MatChipsModule,
    MatProgressBarModule,
    MatTabsModule
  ],
  templateUrl: './my-applications.component.html',
  styleUrl: './my-applications.component.css'
})
export class MyApplicationsComponent {
  
  applications: Application[] = [
    {
      id: 'SOL-2024-001',
      date: new Date('2024-01-15'),
      bankName: 'Banco Solar Verde',
      requestedAmount: 45000,
      status: 'approved',
      projectType: 'Residencial',
      interestRate: 8.5,
      term: 60,
      nextSteps: ['Firmar contrato', 'Programar instalación']
    },
    {
      id: 'SOL-2024-002',
      date: new Date('2024-02-20'),
      bankName: 'EcoFinance Bank',
      requestedAmount: 78000,
      status: 'in-review',
      projectType: 'Comercial',
      nextSteps: ['Evaluación crediticia en proceso', 'Esperar respuesta en 5-7 días hábiles']
    },
    {
      id: 'SOL-2024-003',
      date: new Date('2024-03-10'),
      bankName: 'Banco Solar Verde',
      requestedAmount: 32000,
      status: 'documentation',
      projectType: 'Residencial',
      nextSteps: ['Presentar estados de cuenta actualizados', 'Comprobante de ingresos reciente']
    }
  ];

  displayedColumns: string[] = ['id', 'date', 'bank', 'amount', 'status', 'actions'];

  // Métodos para obtener conteos
  get approvedCount(): number {
    return this.applications.filter(app => app.status === 'approved').length;
  }

  get pendingCount(): number {
    return this.applications.filter(app => app.status === 'in-review' || app.status === 'pending').length;
  }

  get documentationCount(): number {
    return this.applications.filter(app => app.status === 'documentation').length;
  }

  get totalCount(): number {
    return this.applications.length;
  }

  getStatusLabel(status: string): string {
    const statusLabels: { [key: string]: string } = {
      'pending': 'Pendiente',
      'approved': 'Aprobado',
      'rejected': 'Rechazado',
      'in-review': 'En Revisión',
      'documentation': 'Documentación Requerida'
    };
    return statusLabels[status] || status;
  }

  getStatusColor(status: string): string {
    const statusColors: { [key: string]: string } = {
      'pending': 'warn',
      'approved': 'primary',
      'rejected': 'accent',
      'in-review': 'primary',
      'documentation': 'warn'
    };
    return statusColors[status] || '';
  }

  getStatusIcon(status: string): string {
    const statusIcons: { [key: string]: string } = {
      'pending': 'schedule',
      'approved': 'check_circle',
      'rejected': 'cancel',
      'in-review': 'visibility',
      'documentation': 'description'
    };
    return statusIcons[status] || 'help';
  }

  getProgressValue(status: string): number {
    const progressValues: { [key: string]: number } = {
      'pending': 25,
      'documentation': 50,
      'in-review': 75,
      'approved': 100,
      'rejected': 0
    };
    return progressValues[status] || 0;
  }

  viewApplicationDetails(application: Application) {
    console.log('Ver detalles de:', application);
    // Aquí se implementaría la navegación a los detalles
  }

  downloadContract(application: Application) {
    console.log('Descargar contrato de:', application);
    // Aquí se implementaría la descarga del contrato
  }

  uploadDocuments(application: Application) {
    console.log('Subir documentos para:', application);
    // Aquí se implementaría la subida de documentos
  }
}
