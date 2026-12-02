
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from, firstValueFrom } from 'rxjs';
import { Equipo } from '../models/equipo';
import { environment } from '../../environments/environment';
import { AlmacenamientoService } from './almacenamiento';

@Injectable({
    providedIn: 'root'
})
export class EquipoService {

    private url = environment.apiUrl;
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

    async agregarEquipo(nuevoEquipo: Omit<Equipo, 'id'>): Promise<void> {

        const equipos = await this.cargarEquipos();

        const existe = equipos.some(equipo =>
            equipo.numeroSerie.trim().toLowerCase() ===
            nuevoEquipo.numeroSerie.trim().toLowerCase()
        );

        if (existe) {
            throw new Error('El número de serie ya existe');
        }

        const nuevoId = equipos.length > 0
            ? Math.max(...equipos.map(equipo => equipo.id)) + 1
            : 1;

        const equipo: Equipo = {
            ...nuevoEquipo,
            id: nuevoId
        };

        equipos.push(equipo);

        await this.almacenamiento.guardar(this.clave, equipos);

        console.log('Equipo registrado:', equipo);
    }

}
