import { Component, OnInit } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { ActivatedRoute, Router } from '@angular/router';
import { VetementService } from '../services/vetement.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Marque } from '../model/marque.model';

@Component({
  selector: 'app-update-vetement',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-vetement.component.html',
  styles: ``
})
export class UpdateVetementComponent implements OnInit {
  currentVetement = new Vetement();
  marques: Marque[] = [];
  updatedMarId: number | null = null;
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private vetementService: VetementService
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
        this.loadVetement();
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des catégories : ' + err.message;
        this.loading = false;
      }
    });
  }

  loadVetement() {
    const id = +this.activatedRoute.snapshot.params['id'];
    this.vetementService.consulterVetement(id).subscribe({
      next: (supp) => {
        this.currentVetement = supp;
        this.updatedMarId = supp.marque?.idMar || null;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement du vetement : ' + err.message;
        this.loading = false;
      }
    });
  }

  trackByMarque(index: number, mar: Marque): number {
    return mar.idMar;
  }

  updateVetement() {
    if (this.updatedMarId === null) {
      this.errorMessage = 'Veuillez sélectionner une catégorie.';
      return;
    }
    this.loading = true;
    this.errorMessage = '';
    const selectedMar = this.marques.find(mar => mar.idMar === this.updatedMarId);
    if (!selectedMar) {
      this.errorMessage = 'Catégorie sélectionnée non valide.';
      this.loading = false;
      return;
    }
    this.currentVetement.marque = selectedMar;
    this.vetementService.updateVetement(this.currentVetement).subscribe({
      next: () => {
        this.router.navigate(['vetements']);
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la mise à jour du vetement : ' + err.message;
        this.loading = false;
      }
    });
  }
}