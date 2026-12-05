import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  categories = [
    { cle: 'salon', titre: 'Salon', texte: 'Canapés, tables basses et meubles TV pour votre espace de vie.' },
    { cle: 'chambre', titre: 'Chambre', texte: 'Lits, armoires et chevets pour des nuits paisibles.' },
    { cle: 'cuisine', titre: 'Cuisine', texte: 'Tables, chaises et rangements pour le cœur de la maison.' }
  ];

  avantages = [
    { titre: 'Qualité sélectionnée', texte: 'Des meubles choisis pour leur solidité et leur finition.' },
    { titre: 'Livraison rapide', texte: 'Un suivi simple de la commande jusqu\'à votre porte.' },
    { titre: 'Service client', texte: 'Une équipe à votre écoute pour vous conseiller.' }
  ];
}