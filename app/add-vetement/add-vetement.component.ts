import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../services/vetement.service';
import { Marque } from '../model/marque.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-vetement',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-vetement.component.html'
})
export class AddVetementComponent implements OnInit {
  newVetement = new Vetement();
  marques: Marque[] = [];
  newIdMar: number | null = null;
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private vetementService: VetementService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMarques();
  }

  loadMarques() {
    this.loading = true;
    this.errorMessage = '';
    this.vetementService.listeMarques().subscribe({
      next: (cats) => {
        console.log(cats);
        this.marques = cats._embedded.marques;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des catégories : ' + err.message;
        this.loading = false;
      }
    });
  }

  trackByMar(index: number, mar: Marque): number {
    return mar.idMar;
  }

  addVetement() {
    if (this.newIdMar === null) {
      this.errorMessage = 'Veuillez sélectionner une catégorie.';
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
    const selectedMar = this.marques.find(mar => mar.idMar === this.newIdMar);
    if (!selectedMar) {
      this.errorMessage = 'Catégorie sélectionnée non valide.';
      this.loading = false;
      return;
    }
    this.newVetement.marque = selectedMar;
    this.vetementService.ajouterVetement(this.newVetement).subscribe({
      next: () => {
        this.successMessage = 'Supplément ajouté avec succès !';
        this.loading = false;
        this.router.navigate(['vetements']);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de l\'ajout du s : ' + err.message;
        this.loading = false;
      }
    });
  }
}