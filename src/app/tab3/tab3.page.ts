
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonInput,
  IonItem,
  IonList,
  IonButton,
  AlertController
} from '@ionic/angular';

import { AlmacenamientoService } from '../services/almacenamiento';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonInput,
    IonItem,
    IonList,
    IonButton
  ],
})
export class Tab3Page {

  nombre = '';
  correo = '';
  departamento = '';
  cargo = '';

  constructor(
    private almacenamiento: AlmacenamientoService,
    private alertController: AlertController,
    private cdr: ChangeDetectorRef
  ) { }

  async ionViewWillEnter() {
    try {
      const perfil = await this.almacenamiento.obtener('perfil');

      if (perfil) {
        this.nombre = perfil.nombre;
        this.correo = perfil.correo;
        this.departamento = perfil.departamento;
        this.cargo = perfil.cargo;
      }

      this.cdr.detectChanges();

    } catch {
      await this.mostrarMensaje(
        'Error',
        'No se pudo recuperar el perfil'
      );
    }
  }

  async guardarPerfil() {

    if (
      !this.nombre.trim() ||
      !this.correo.trim() ||
      !this.departamento.trim() ||
      !this.cargo.trim()
    ) {
      await this.mostrarMensaje(
        'Atención',
        'Complete todos los campos'
      );
      return;
    }

    const perfil = {
      nombre: this.nombre.trim(),
      correo: this.correo.trim(),
      departamento: this.departamento.trim(),
      cargo: this.cargo.trim()
    };

    try {
      await this.almacenamiento.guardar('perfil', perfil);

      await this.mostrarMensaje(
        'Perfil actualizado',
        'Los datos fueron guardados correctamente'
      );

    } catch {
      await this.mostrarMensaje(
        'Error',
        'No se pudo guardar el perfil'
      );
    }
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
