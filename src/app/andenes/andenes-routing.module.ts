import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AndenesPage } from './andenes.page';

const routes: Routes = [
  {
    path: '',
    component: AndenesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AndenesPageRoutingModule {}
