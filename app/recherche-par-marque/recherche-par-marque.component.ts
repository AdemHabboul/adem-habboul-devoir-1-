import { Component, OnInit } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { Marque } from '../model/marque.model';
import { VetementService } from '../services/vetement.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recherche-par-marque',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recherche-par-marque.component.html',
  styles: ``
})
export class RechercheParMarqueComponent implements OnInit {

  vetements!: Vetement[];
  idMarque!: number;
  marques!: Marque[];

  constructor(private vetementService: VetementService) {}
  ngOnInit(): void {
    this.vetementService.listeMarques().subscribe({
      next: (response) => {
        this.marques = response._embedded.marques;
        console.log('Marques loaded:', this.marques);
      },
      error: (err) => {
        console.error('Error loading marques:', err);
      }
    });
  }

  onChange() {
    if (this.idMarque) {
      this.vetementService.rechercherParMarque(this.idMarque).subscribe({
        next: (vetements) => {
          this.vetements = vetements;
          console.log('Filtered vetements:', vetements);
        },
        error: (err) => {
          console.error('Error filtering vetements:', err);
        }
      });
    }
  }
}