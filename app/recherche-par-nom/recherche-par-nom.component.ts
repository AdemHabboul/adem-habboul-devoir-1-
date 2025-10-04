import { Component, OnInit } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../services/vetement.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recherche-par-nom',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl:'./recherche-par-nom.component.html',
  styleUrls: []
})
export class RechercheParNomComponent implements OnInit {
  vetements: Vetement[] = [];
  allVetements: Vetement[] = [];
  nomVetement: string = '';

  constructor(private vetementService: VetementService) {}

  ngOnInit(): void {
    this.vetementService.listeVetements().subscribe({
      next: (vetes) => {
        this.vetements = vetes;
        this.allVetements = vetes;
      },
      error: (err) => console.error('Error fetching vetements:', err)
    });
  }

  rechercherVetes(): void {
    if (this.nomVetement.trim()) {
      this.vetementService.rechercherParNom(this.nomVetement).subscribe({
        next: (vetes) => {
          this.vetements = vetes;
        },
        error: (err) => {
          console.error('Error searching vetements:', err);
          this.vetements = [];
        }
      });
    } else {
      this.vetements = [...this.allVetements];
    }
  }

  onKeyUp(searchTerm: string): void {
    if (searchTerm.trim()) {
      this.vetements = this.allVetements.filter(
        (item) =>
          item.nomVetement.toLowerCase().includes(searchTerm.toLowerCase())
      );
    } else {
      this.vetements = [...this.allVetements];
    }
  }
}