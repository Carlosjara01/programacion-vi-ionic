
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Equipo } from '../models/equipo';

@Injectable({
    providedIn: 'root'
})
export class EquipoService {

    private url = 'assets/data/equipos.json';

    constructor(private http: HttpClient) { }

    obtenerEquipos(): Observable<Equipo[]> {
        return this.http.get<Equipo[]>(this.url);
    }

}
