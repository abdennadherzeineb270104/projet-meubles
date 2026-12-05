import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { HomeComponent } from './components/home/home.component';
import { MeublesComponent } from './components/meubles/meubles.component';
import { MeubleAddComponent } from './components/meuble-add/meuble-add.component';
import { MeubleEditComponent } from './components/meuble-edit/meuble-edit.component';
import { PrixPipe } from './pipes/prix.pipe';
import { StockLabelPipe } from './pipes/stock-label.pipe';

@NgModule({
  declarations: [
    AppComponent,
    NavBarComponent,
    HomeComponent,
    MeublesComponent,
    MeubleAddComponent,
    MeubleEditComponent,
    PrixPipe,
    StockLabelPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }