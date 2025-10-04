import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { VetementService } from '../services/vetement.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-vetements',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './vetements.component.html',
})
export class VetementsComponent implements OnInit {
  vetements: Vetement[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private vetementService: VetementService,
    public authService: AuthService) {}

  ngOnInit(): void {
    this.chargerVetements();
  }

  chargerVetements() {
    this.loading = true;
    this.errorMessage = '';
    this.vetementService.listeVetements().subscribe({
      next: (prods) => {
        console.log(prods);
        this.vetements = prods;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement des vetements : ' + err.message;
        this.loading = false;
      }
    });
  }

  supprimerVetement(s: Vetement) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf) {
      this.vetementService.supprimerVetement(s.idVetement).subscribe({
        next: () => {
          console.log("Supplément supprimé");
          this.chargerVetements();
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de la suppression du vetement : ' + err.message;
        }
      });
    }
  }
}