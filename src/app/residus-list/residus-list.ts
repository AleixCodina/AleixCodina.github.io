import { Component, inject, signal, computed } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ResidusService } from '../services/residus.service';
import { EstatResidu, TipusResidu } from '../models/residu.model';

@Component({
  selector: 'app-residus-list',
  imports: [RouterLink, NgClass],
  templateUrl: './residus-list.html',
  styleUrl: './residus-list.css',
})
export class ResidusListComponent {
  private residusService = inject(ResidusService);

  mostrarNomesPendents = signal(false);

  llista = computed(() =>
    this.mostrarNomesPendents() ? this.residusService.pendents() : this.residusService.residus()
  );

  totalPendents = computed(() => this.residusService.pendents().length);
  totalResidus = computed(() => this.residusService.residus().length);

  tipusClass(tipus: TipusResidu): string {
    const map: Record<TipusResidu, string> = {
      Perillós: 'card-perillon',
      Reciclable: 'card-reciclable',
      Especial: 'card-especial',
    };
    return map[tipus];
  }

  tipusBadgeClass(tipus: TipusResidu): string {
    const map: Record<TipusResidu, string> = {
      Perillós: 'badge-tipus tipus-perillon',
      Reciclable: 'badge-tipus tipus-reciclable',
      Especial: 'badge-tipus tipus-especial',
    };
    return map[tipus];
  }

  toggleFiltrar(): void {
    this.mostrarNomesPendents.update(v => !v);
  }

  canviarEstat(id: number, estat: EstatResidu): void {
    this.residusService.actualitzarEstat(id, estat);
  }

  eliminar(id: number): void {
    this.residusService.eliminar(id);
  }
}
