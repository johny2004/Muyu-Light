import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatGridListModule } from '@angular/material/grid-list';
import { PanelService, SolarPanel } from '../../services/panel.service';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatDividerModule,
    MatGridListModule
  ],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})
export class CatalogComponent {
  
  // Filtros
  selectedBrand = '';
  selectedType = '';
  minPower = 0;
  maxPower = 1000;
  sortBy = 'power';

  // Opciones de filtro
  brands = ['SunPower', 'LG', 'Jinko Solar', 'Canadian Solar', 'Trina Solar', 'Q-Cells'];
  types = ['monocristalino', 'policristalino', 'amorfo'];
  sortOptions = [
    { value: 'power', label: 'Potencia' },
    { value: 'price', label: 'Precio' },
    { value: 'efficiency', label: 'Eficiencia' },
    { value: 'brand', label: 'Marca' }
  ];

  // Catálogo de paneles solares
  allPanels: SolarPanel[] = [];
  filteredPanels: SolarPanel[] = [];

  constructor(private router: Router, private panelService: PanelService) {
    this.allPanels = this.panelService.getAllPanels();
    this.applyFilters();
  }

  applyFilters() {
    this.filteredPanels = this.allPanels.filter(panel => {
      const brandMatch = !this.selectedBrand || panel.brand === this.selectedBrand;
      const typeMatch = !this.selectedType || panel.type === this.selectedType;
      const powerMatch = panel.power >= this.minPower && panel.power <= this.maxPower;
      
      return brandMatch && typeMatch && powerMatch;
    });

    this.sortPanels();
  }

  sortPanels() {
    this.filteredPanels.sort((a, b) => {
      switch (this.sortBy) {
        case 'power':
          return b.power - a.power;
        case 'price':
          return a.price - b.price;
        case 'efficiency':
          return b.efficiency - a.efficiency;
        case 'brand':
          return a.brand.localeCompare(b.brand);
        default:
          return 0;
      }
    });
  }

  clearFilters() {
    this.selectedBrand = '';
    this.selectedType = '';
    this.minPower = 0;
    this.maxPower = 1000;
    this.sortBy = 'power';
    this.applyFilters();
  }

  getPricePerWatt(panel: SolarPanel): number {
    return panel.price / panel.power;
  }

  selectPanel(panel: SolarPanel) {
    // Redirigir al simulador con este panel preseleccionado
    this.router.navigate(['/simulador'], { queryParams: { panelId: panel.id } });
  }

  viewPanelDetails(panel: SolarPanel) {
    this.router.navigate(['/panel', panel.id]);
  }
}
