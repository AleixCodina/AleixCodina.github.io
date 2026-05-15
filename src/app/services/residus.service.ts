import { Injectable, signal, computed } from '@angular/core';
import { Residu, EstatResidu } from '../models/residu.model';

@Injectable({ providedIn: 'root' })
export class ResidusService {
  private _residus = signal<Residu[]>([
    { id: 1, nom: 'Oli industrial', tipus: 'Perillós', pes: 12.5, data: '2024-01-15', estat: 'Pendent' },
    { id: 2, nom: 'Cartró i paper', tipus: 'Reciclable', pes: 45.0, data: '2024-01-20', estat: 'Processat' },
    { id: 3, nom: 'Bateries de plom', tipus: 'Especial', pes: 8.3, data: '2024-02-01', estat: 'Pendent' },
    { id: 4, nom: 'Plàstic industrial', tipus: 'Reciclable', pes: 23.7, data: '2024-02-05', estat: 'Pendent' },
    { id: 5, nom: 'Dissolvents químics', tipus: 'Perillós', pes: 6.0, data: '2024-02-10', estat: 'Processat' },
  ]);

  private nextId = 6;

  readonly residus = this._residus.asReadonly();
  readonly pendents = computed(() => this._residus().filter(r => r.estat === 'Pendent'));

  afegir(residu: Omit<Residu, 'id'>): void {
    this._residus.update(list => [...list, { ...residu, id: this.nextId++ }]);
  }

  actualitzarEstat(id: number, estat: EstatResidu): void {
    this._residus.update(list => list.map(r => (r.id === id ? { ...r, estat } : r)));
  }

  eliminar(id: number): void {
    this._residus.update(list => list.filter(r => r.id !== id));
  }
}
