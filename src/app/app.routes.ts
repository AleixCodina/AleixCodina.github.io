import { Routes } from '@angular/router';
import { ResidusListComponent } from './residus-list/residus-list';
import { ResidusFormComponent } from './residu-form/residu-form';

export const routes: Routes = [
  { path: '', component: ResidusListComponent },
  { path: 'afegir', component: ResidusFormComponent },
  { path: '**', redirectTo: '' },
];
