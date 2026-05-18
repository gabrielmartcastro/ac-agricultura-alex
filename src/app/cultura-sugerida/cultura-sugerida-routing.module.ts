import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CulturaSugeridaPage } from './cultura-sugerida.page';

const routes: Routes = [
  {
    path: '',
    component: CulturaSugeridaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CulturaSugeridaPageRoutingModule {}
