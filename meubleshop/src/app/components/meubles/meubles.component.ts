import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, map, startWith } from 'rxjs/operators';
import { Meuble } from '../../model/meuble.model';
import { AppDataState, DataStateEnum } from '../../state/meuble.state';
import { MeublesService } from '../../services/meubles.service';

@Component({
  selector: 'app-meubles',
  templateUrl: './meubles.component.html',
  styleUrl: './meubles.component.css'
})
export class MeublesComponent implements OnInit {
  meubles$: Observable<AppDataState<Meuble[]>> | null = null;
  readonly DataStateEnum = DataStateEnum;
  readonly seuilStock = 5;

  readonly categories = [
    { cle: '', titre: 'Tous' },
    { cle: 'salon', titre: 'Salon' },
    { cle: 'chambre', titre: 'Chambre' },
    { cle: 'cuisine', titre: 'Cuisine' }
  ];

  categorieActive = '';
  recherche = '';
  seulementDisponibles = false;

  constructor(
    private meublesService: MeublesService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.categorieActive = params['categorie'] ?? '';
      this.charger();
    });
  }

  charger(): void {
    const mot = this.recherche.trim();
    let source$: Observable<Meuble[]>;

    if (mot) {
      source$ = this.meublesService.search(mot);
    } else if (this.categorieActive) {
      source$ = this.meublesService.getByCategorie(this.categorieActive);
    } else if (this.seulementDisponibles) {
      source$ = this.meublesService.getDisponibles();
    } else {
      source$ = this.meublesService.getAll();
    }

    const chargement: AppDataState<Meuble[]> = { dataState: DataStateEnum.LOADING };

    this.meubles$ = source$.pipe(
      map((liste): AppDataState<Meuble[]> => ({
        dataState: DataStateEnum.LOADED,
        data: liste.filter(m =>
          (!this.categorieActive || m.categorie === this.categorieActive) &&
          (!this.seulementDisponibles || m.disponible)
        )
      })),
      startWith(chargement),
      catchError((err): Observable<AppDataState<Meuble[]>> => of({
        dataState: DataStateEnum.ERROR,
        errorMessage: err.status === 0
          ? 'Impossible de joindre l\'API. Vérifiez que le serveur tourne (terminal 1).'
          : err.message
      }))
    );
  }

  choisirCategorie(cle: string): void {
    this.router.navigate(['/meubles'], { queryParams: { categorie: cle || null } });
  }

  onDisponibleChange(valeur: boolean): void {
    this.seulementDisponibles = valeur;
    this.charger();
  }

  basculerDispo(meuble: Meuble): void {
    this.meublesService.toggleDispo(meuble).subscribe({
      next: () => this.charger(),
      error: () => alert('La modification a échoué.')
    });
  }

  supprimer(meuble: Meuble): void {
    if (confirm(`Supprimer « ${meuble.nom} » ?`)) {
      this.meublesService.delete(meuble.id!).subscribe({
        next: () => this.charger(),
        error: () => alert('La suppression a échoué.')
      });
    }
  }

  imageUrl(meuble: Meuble): string {
    return `/assets/images/${meuble.image}`;
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  stockClass(meuble: Meuble): string {
    if (meuble.stock <= 0) { return 'text-bg-danger'; }
    if (meuble.stock <= this.seuilStock) { return 'text-bg-warning'; }
    return 'text-bg-success';
  }
}