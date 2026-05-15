import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ResidusService } from '../services/residus.service';
import { TipusResidu } from '../models/residu.model';

@Component({
  selector: 'app-residu-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './residu-form.html',
  styleUrl: './residu-form.css',
})
export class ResidusFormComponent {
  private residusService = inject(ResidusService);
  private router = inject(Router);

  nom = '';
  tipus: TipusResidu = 'Reciclable';
  pes: number | null = null;
  data = new Date().toISOString().split('T')[0];

  readonly tipusOpcions: TipusResidu[] = ['Perillós', 'Reciclable', 'Especial'];

  get formulariValid(): boolean {
    return this.nom.trim().length > 0 && !!this.pes && this.pes > 0;
  }

  enviar(): void {
    if (!this.formulariValid || !this.pes) return;
    this.residusService.afegir({
      nom: this.nom.trim(),
      tipus: this.tipus,
      pes: this.pes,
      data: this.data,
      estat: 'Pendent',
    });
    this.router.navigate(['/']);
  }
}
