import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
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
  IonSearchbar,
  IonSelect,
  IonSelectOption
} from '@ionic/angular';

import { Equipo } from '../models/equipo';
import { EquipoService } from '../services/equipo';
import { FormatoSeriePipe } from '../pipes/formato-serie-pipe';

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
    IonSearchbar,
    IonSelect,
    IonSelectOption,
    FormatoSeriePipe
  ],
})
export class Tab1Page implements OnInit {

  equipos: Equipo[] = [];
  equiposFiltrados: Equipo[] = [];
  busqueda: string = '';
  categoriaSeleccionada: string = 'Todas';
  categorias: string[] = [];
  private primeraEntrada = true;

  constructor(
    private equipoService: EquipoService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
  this.cargarEquipos();
}

ionViewWillEnter(): void {
  if (this.primeraEntrada) {
    this.primeraEntrada = false;
    return;
  }

  this.cargarEquipos();
}

  cargarEquipos() {
    this.equipoService.obtenerEquipos().subscribe({
      next: (datos) => {
        this.equipos = datos;
        this.categorias = [
          ...new Set(datos.map(equipo => equipo.categoria))
        ];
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

  cambiarCategoria(event: CustomEvent) {
    console.log('Evento recibido:', event);
    this.categoriaSeleccionada = event.detail.value;
    this.filtrarEquipos();
    this.cdr.detectChanges();

    console.log('Categoría seleccionada:', this.categoriaSeleccionada);
    console.log('Equipos encontrados:', this.equiposFiltrados);
  }

  filtrarEquipos() {
    const texto = this.busqueda.toLowerCase().trim();

    this.equiposFiltrados = this.equipos.filter(equipo => {
      const coincideBusqueda =
        equipo.nombre.toLowerCase().includes(texto) ||
        equipo.marca.toLowerCase().includes(texto) ||
        equipo.modelo.toLowerCase().includes(texto) ||
        equipo.numeroSerie.toLowerCase().includes(texto);

      const coincideCategoria =
        this.categoriaSeleccionada === 'Todas' ||
        equipo.categoria === this.categoriaSeleccionada;

      return coincideBusqueda && coincideCategoria;
    });
  }

  obtenerColorEstado(estado: string): string {
    switch (estado) {
      case 'Disponible':
        return 'success';

      case 'En uso':
        return 'primary';

      case 'En mantenimiento':
        return 'warning';

      default:
        return 'medium';
    }
  }

}