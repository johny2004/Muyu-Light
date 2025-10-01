import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { PanelService, SolarPanel } from '../../services/panel.service';

@Component({
  selector: 'app-panel-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatDividerModule,
    MatChipsModule,
    MatTabsModule,
    MatTableModule
  ],
  templateUrl: './panel-detail.component.html',
  styleUrl: './panel-detail.component.css'
})
export class PanelDetailComponent implements OnInit {
  panel: SolarPanel | null = null;
  relatedPanels: SolarPanel[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private panelService: PanelService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const panelId = parseInt(params['id']);
      this.panel = this.panelService.getPanelById(panelId) || null;
      
      if (this.panel) {
        // Obtener paneles relacionados de la misma marca
        this.relatedPanels = this.panelService.getPanelsByBrand(this.panel.brand)
          .filter(p => p.id !== this.panel!.id)
          .slice(0, 3);
      }
    });
  }

  selectPanel() {
    if (this.panel) {
      this.router.navigate(['/simulador'], { queryParams: { panelId: this.panel.id } });
    }
  }

  goBack() {
    this.router.navigate(['/catalogo']);
  }

  getPricePerWatt(): number {
    return this.panel ? this.panel.price / this.panel.power : 0;
  }

  viewRelatedPanel(panel: SolarPanel) {
    this.router.navigate(['/panel', panel.id]);
  }
}
