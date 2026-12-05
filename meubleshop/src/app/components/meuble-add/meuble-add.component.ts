import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MeublesService } from '../../services/meubles.service';

@Component({
  selector: 'app-meuble-add',
  templateUrl: './meuble-add.component.html',
  styleUrl: './meuble-add.component.css'
})
export class MeubleAddComponent implements OnInit {
  meubleForm!: FormGroup;
  submitted = false;
  enregistrement = false;
  erreur = '';
  readonly categories = ['salon', 'chambre', 'cuisine'];

  constructor(
    private fb: FormBuilder,
    private meublesService: MeublesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.meubleForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3)]],
      categorie: ['salon', Validators.required],
      prix: [null, [Validators.required, Validators.min(1)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      image: [''],
      description: [''],
      disponible: [true]
    });
  }

  get f() {
    return this.meubleForm.controls;
  }

  onSave(): void {
    this.submitted = true;
    if (this.meubleForm.invalid) {
      return;
    }

    this.enregistrement = true;
    this.erreur = '';

    this.meublesService.save(this.meubleForm.value).subscribe({
      next: () => this.router.navigateByUrl('/meubles'),
      error: () => {
        this.erreur = 'L\'enregistrement a échoué. Vérifiez les champs et que l\'API tourne.';
        this.enregistrement = false;
      }
    });
  }
}