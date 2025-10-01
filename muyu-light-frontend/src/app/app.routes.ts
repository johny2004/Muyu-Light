import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { SolarDiagnosisComponent } from './pages/solar-diagnosis/solar-diagnosis.component';
import { SimulatorComponent } from './pages/simulator/simulator.component';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { PanelDetailComponent } from './pages/panel-detail/panel-detail.component';
import { CreditApplicationComponent } from './pages/credit-application/credit-application.component';
import { MyApplicationsComponent } from './pages/my-applications/my-applications.component';
import { ClientDashboardComponent } from './pages/client-dashboard/client-dashboard.component';
import { InstallerDashboardComponent } from './pages/installer-dashboard/installer-dashboard.component';
import { BankDashboardComponent } from './pages/bank-dashboard/bank-dashboard.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'diagnostico-solar', component: SolarDiagnosisComponent },
  { path: 'simulador', component: SimulatorComponent },
  { path: 'catalogo', component: CatalogComponent },
  { path: 'panel/:id', component: PanelDetailComponent },
  { path: 'solicitud-credito', component: CreditApplicationComponent },
  { path: 'mis-solicitudes', component: MyApplicationsComponent },
  { path: 'dashboard-cliente', component: ClientDashboardComponent },
  { path: 'dashboard-instalador', component: InstallerDashboardComponent },
  { path: 'dashboard-banco', component: BankDashboardComponent },
  { path: 'dashboard-admin', component: AdminDashboardComponent },
  { path: '**', redirectTo: '' }
];
