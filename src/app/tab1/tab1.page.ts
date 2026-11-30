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
  IonBadge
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
    IonBadge
  ],
})
export class Tab1Page implements OnInit {

  equipos: Equipo[] = [];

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
        console.log('Equipos cargados:', datos);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar los equipos', error);
      }
    });
  }

}