import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonBadge,
  IonSearchbar
} from '@ionic/angular';

import { Equipo } from '../models/equipo';
import { EquipoService } from '../services/equipo';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonBadge,
    IonSearchbar
  ],
})
export class Tab1Page implements OnInit {

  equipos: Equipo[] = [];
  equiposFiltrados: Equipo[] = [];
  busqueda: string = '';

  constructor(
    private equipoService: EquipoService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.cargarEquipos();
  }

  cargarEquipos() {
    this.equipoService.obtenerEquipos().subscribe({
      next: (datos) => {
        this.equipos = datos;
        this.filtrarEquipos();
        console.log('Equipos cargados:', datos);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar los equipos', error);
      }
    });
  }

  buscarEquipos(event: CustomEvent) {
    this.busqueda = event.detail.value || '';
    this.filtrarEquipos();
    this.cdr.detectChanges();
  }

  filtrarEquipos() {
    const texto = this.busqueda.toLowerCase().trim();

    this.equiposFiltrados = this.equipos.filter(equipo =>
      equipo.nombre.toLowerCase().includes(texto) ||
      equipo.marca.toLowerCase().includes(texto) ||
      equipo.modelo.toLowerCase().includes(texto) ||
      equipo.numeroSerie.toLowerCase().includes(texto)
    );
  }
}