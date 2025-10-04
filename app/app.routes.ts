import { Routes } from '@angular/router';
import { VetementsComponent } from './vetements/vetements.component';
import { AddVetementComponent } from './add-vetement/add-vetement.component';
import { UpdateVetementComponent } from './update-vetement/update-vetement.component';
import { RechercheParMarqueComponent } from './recherche-par-marque/recherche-par-marque.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { ListeMarquesComponent } from './liste-marques/liste-marques.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { vetementGuard } from './vetement.guard';
import { RegisterComponent } from './register/register.component';
import { VerifEmailComponent } from './verif-email/verif-email.component';

export const routes: Routes = [
  { path: 'verifEmail', component: VerifEmailComponent },
  {path:'register',component:RegisterComponent},
  { path: "vetements", component: VetementsComponent },
  {path: "add-vetement", component : AddVetementComponent, canActivate:[vetementGuard]},
  {path: "", redirectTo: "vetements", pathMatch: "full"},
  {path: "updateVetement/:id", component: UpdateVetementComponent},
  { path: "rechercheParMarque", component: RechercheParMarqueComponent },
  { path: "rechercheParNom", component: RechercheParNomComponent },
  { path: "listeMarques", component: ListeMarquesComponent },
  {path: 'login', component: LoginComponent},
  {path: 'app-forbidden', component: ForbiddenComponent}




];
