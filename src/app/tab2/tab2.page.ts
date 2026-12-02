
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { EquipoService } from '../services/equipo';
import { AlertController } from '@ionic/angular';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonItem,
  IonList,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/angular';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonItem,
    IonList,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
  ],
})
export class Tab2Page {

  nombre = '';
  categoria = '';
  marca = '';
  modelo = '';
  numeroSerie = '';
  estado = '';
  ubicacion = '';
  guardando = false;

  categorias = [
    'Computadoras',
    'Perifericos',
    'Impresoras',
    'Redes'
  ];

  estados = [
    'Disponible',
    'En uso',
    'En mantenimiento'
  ];

  constructor(
    private equipoService: EquipoService,
    private alertController: AlertController,
    private cdr: ChangeDetectorRef
  ) { }



  async guardarEquipo(formulario: NgForm) {

    if (this.guardando) {
      return;
    }

    if (
      !this.nombre.trim() ||
      !this.categoria ||
      !this.marca.trim() ||
      !this.modelo.trim() ||
      !this.numeroSerie.trim() ||
      !this.estado ||
      !this.ubicacion.trim()
    ) {
      await this.mostrarMensaje(
        'Atención',
        'Complete todos los campos obligatorios'
      );
      return;
    }

    this.guardando = true;
    this.cdr.detectChanges();

    try {

      await this.equipoService.agregarEquipo({
        nombre: this.nombre.trim(),
        categoria: this.categoria,
        marca: this.marca.trim(),
        modelo: this.modelo.trim(),
        numeroSerie: this.numeroSerie.trim(),
        estado: this.estado,
        ubicacion: this.ubicacion.trim(),
        imagen: ''
      });

      this.limpiarFormulario();
      formulario.resetForm({
        nombre: '',
        categoria: '',
        marca: '',
        modelo: '',
        numeroSerie: '',
        estado: '',
        ubicacion: ''
      });
      this.cdr.detectChanges();

      await this.mostrarMensaje(
        'Registro exitoso',
        'El equipo fue registrado correctamente'
      );

    } catch (error) {

      const mensaje = error instanceof Error
        ? error.message
        : 'No se pudo registrar el equipo';

      await this.mostrarMensaje('Error', mensaje);

    } finally {
      this.guardando = false;
      this.cdr.detectChanges();
    }

  }

  limpiarFormulario() {
    this.nombre = '';
    this.categoria = '';
    this.marca = '';
    this.modelo = '';
    this.numeroSerie = '';
    this.estado = '';
    this.ubicacion = '';
  }


  async mostrarMensaje(titulo: string, mensaje: string) {

    const alerta = await this.alertController.create({
      header: titulo,
      message: mensaje,
      buttons: ['Aceptar']
    });

    await alerta.present();

  }

}
