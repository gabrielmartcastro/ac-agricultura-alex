import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CulturaSugeridaPageRoutingModule } from './cultura-sugerida-routing.module';

import { CulturaSugeridaPage } from './cultura-sugerida.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CulturaSugeridaPageRoutingModule
  ],
  declarations: [CulturaSugeridaPage]
})
export class CulturaSugeridaPageModule {}
