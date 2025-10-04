import { Injectable } from '@angular/core';
import { Vetement } from '../model/vetement.model';
import { Marque } from '../model/marque.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MarqueWrapper } from '../model/Marque-Wrapped';
import { AuthService } from './auth.service';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class VetementService {
  apiURL: string = 'http://localhost:8081/vetements/api';
  apiURLMar: string = 'http://localhost:8081/vetements/api/marques';

  constructor(private http: HttpClient, private authService: AuthService) {}

  listeVetements(): Observable<Vetement[]> {
    return this.http.get<Vetement[]>(`${this.apiURL}/all`, httpOptions);
  }

  ajouterVetement(vete: Vetement): Observable<Vetement> {
    return this.http.post<Vetement>(`${this.apiURL}/addvete`, vete, httpOptions);
  }

  supprimerVetement(id: number) {
    const url = `${this.apiURL}/delvete/${id}`;
    return this.http.delete(url, httpOptions);
  }

  consulterVetement(id: number): Observable<Vetement> {
    const url = `${this.apiURL}/getbyid/${id}`;
    return this.http.get<Vetement>(url, httpOptions);
  }

  updateVetement(vete: Vetement): Observable<Vetement> {
    return this.http.put<Vetement>(`${this.apiURL}/updatevete`, vete, httpOptions);
  }

  listeMarques(): Observable<MarqueWrapper> {
    return this.http.get<MarqueWrapper>(this.apiURLMar, httpOptions);
  }

  consulterMarque(id: number): Observable<Marque> {
    const url = `${this.apiURLMar}/${id}`;
    return this.http.get<Marque>(url, httpOptions);
  }

  rechercherParMarque(idMar: number): Observable<Vetement[]> {
    const url = `${this.apiURL}/vetesmar/${idMar}`;
    return this.http.get<Vetement[]>(url, httpOptions);
  }

  rechercherParNom(nom: string): Observable<Vetement[]> {
    const url = `${this.apiURL}/vetesByName/${nom}`;
    return this.http.get<Vetement[]>(url, httpOptions);
  }

  addMarque(mar: Marque): Observable<Marque> {
    return this.http.post<Marque>(this.apiURLMar, mar, httpOptions);
  }

  updateMarque(mar: Marque): Observable<Marque> {
    const url = `${this.apiURLMar}/${mar.idMar}`;
    return this.http.put<Marque>(url, mar, httpOptions);
  }
}