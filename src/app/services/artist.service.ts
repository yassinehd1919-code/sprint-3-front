import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Artist } from '../model/artist.model';
import { CategorieWrapper } from '../model/categorie-wrapper.model';
import { environment } from '../../environments/environment';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class ArtistService {
  apiURL: string = environment.apiURL;
  apiURLCat: string = environment.apiURLCat;

  constructor(private http: HttpClient) {}

  listeArtists(): Observable<Artist[]> {
    return this.http.get<Artist[]>(this.apiURL);
  }

  ajouterArtist(art: Artist): Observable<Artist> {
    return this.http.post<Artist>(this.apiURL, art, httpOptions);
  }

  supprimerArtist(id: number) {
    const url = `${this.apiURL}/${id}`;
    return this.http.delete(url, httpOptions);
  }

  consulterArtist(id: number): Observable<Artist> {
    const url = `${this.apiURL}/${id}`;
    return this.http.get<Artist>(url);
  }

  updateArtist(art: Artist): Observable<Artist> {
    return this.http.put<Artist>(this.apiURL, art, httpOptions);
  }

  // Catégories via Spring Data REST (réponse enveloppée dans _embedded)
  listeCategories(): Observable<CategorieWrapper> {
    return this.http.get<CategorieWrapper>(this.apiURLCat);
  }
}
