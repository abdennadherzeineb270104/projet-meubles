import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Meuble } from '../../model/meuble.model';
import { MeublesService } from '../../services/meubles.service';

@Component({
  selector: 'app-meuble-edit',
  templateUrl: './meuble-edit.component.html',
  styleUrl: './meuble-edit.component.css'
})
export class MeubleEditComponent implements OnInit {
  meubleForm!: FormGroup;
  id = '';
  chargement = true;
  introuvable = false;
  submitted = false;
  enregistrement = false;
  erreur = '';
  readonly categories = ['salon', 'chambre', 'cuisine'];

  constructor(
    private fb: FormBuilder,
    private meublesService: MeublesService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') ?? '';

    this.meubleForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      categorie: ['salon', Validators.required],
      prix: [null, [Validators.required, Validators.min(1)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      image: [''],
      description: [''],
      disponible: [true]
    });

    this.meublesService.getOne(this.id).subscribe({
      next: meuble => {
        this.meubleForm.patchValue(meuble);
        this.chargement = false;
      },
      error: () => {
        this.introuvable = true;
        this.chargement = false;
      }
    });
  }

  get f() {
    return this.meubleForm.controls;
  }

  onUpdate(): void {
    this.submitted = true;
    if (this.meubleForm.invalid) {
      return;
    }

    this.enregistrement = true;
    this.erreur = '';

    const meuble: Meuble = { ...this.meubleForm.value, id: this.id };

    this.meublesService.update(meuble).subscribe({
      next: () => this.router.navigateByUrl('/meubles'),
      error: () => {
        this.erreur = 'La modification a échoué. Vérifiez les champs et que l\'API tourne.';
        this.enregistrement = false;
      }
    });
  }
}