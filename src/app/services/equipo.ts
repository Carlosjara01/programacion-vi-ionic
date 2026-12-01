
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from, firstValueFrom } from 'rxjs';
import { Equipo } from '../models/equipo';
import { AlmacenamientoService } from './almacenamiento';

@Injectable({
    providedIn: 'root'
})
export class EquipoService {

    private url = 'assets/data/equipos.json';
    private clave = 'equipos';

    constructor(
        private http: HttpClient,
        private almacenamiento: AlmacenamientoService
    ) { }

    obtenerEquipos(): Observable<Equipo[]> {
        return from(this.cargarEquipos());
    }

    private async cargarEquipos(): Promise<Equipo[]> {
        const guardados = await this.almacenamiento.obtener(this.clave);

        if (guardados !== null && guardados !== undefined) {
            console.log('Equipos recuperados de Storage');
            return guardados;
        }

        const equipos = await firstValueFrom(
            this.http.get<Equipo[]>(this.url)
        );

        await this.almacenamiento.guardar(this.clave, equipos);

        console.log('Equipos guardados en Storage');

        return equipos;
    }

}
