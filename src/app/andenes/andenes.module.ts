import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { AndenesPageRoutingModule } from './andenes-routing.module';

import { AndenesPage } from './andenes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AndenesPageRoutingModule
  ],
  declarations: [AndenesPage]
})
export class AndenesPageModule {}
