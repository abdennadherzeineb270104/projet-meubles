import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Meuble } from '../model/meuble.model';

@Injectable({
  providedIn: 'root'
})
export class MeublesService {
  private url = 'http://localhost:3000/meubles';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Meuble[]> {
    return this.http.get<Meuble[]>(this.url);
  }

  getDisponibles(): Observable<Meuble[]> {
    const params = new HttpParams().set('disponible', 'true');
    return this.http.get<Meuble[]>(this.url, { params });
  }

  getByCategorie(categorie: string): Observable<Meuble[]> {
    const params = new HttpParams().set('categorie', categorie);
    return this.http.get<Meuble[]>(this.url, { params });
  }

  search(mot: string): Observable<Meuble[]> {
    const params = new HttpParams().set('nom_like', mot);
    return this.http.get<Meuble[]>(this.url, { params });
  }

  getOne(id: string): Observable<Meuble> {
    return this.http.get<Meuble>(`${this.url}/${id}`);
  }

  save(meuble: Meuble): Observable<Meuble> {
    return this.http.post<Meuble>(this.url, meuble);
  }

  update(meuble: Meuble): Observable<Meuble> {
    return this.http.put<Meuble>(`${this.url}/${meuble.id}`, meuble);
  }

  toggleDispo(meuble: Meuble): Observable<Meuble> {
    return this.update({ ...meuble, disponible: !meuble.disponible });
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}