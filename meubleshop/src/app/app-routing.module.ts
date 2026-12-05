import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { MeublesComponent } from './components/meubles/meubles.component';
import { MeubleAddComponent } from './components/meuble-add/meuble-add.component';
import { MeubleEditComponent } from './components/meuble-edit/meuble-edit.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'meubles', component: MeublesComponent },
  { path: 'newMeuble', component: MeubleAddComponent },
  { path: 'editMeuble/:id', component: MeubleEditComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }