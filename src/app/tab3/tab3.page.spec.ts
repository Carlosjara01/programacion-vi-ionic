
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { AlertController } from '@ionic/angular';

import { Tab3Page } from './tab3.page';
import { AlmacenamientoService } from '../services/almacenamiento';

describe('Tab3Page', () => {

  let component: Tab3Page;
  let fixture: ComponentFixture<Tab3Page>;

  let perfilGuardado: any;

  beforeEach(async () => {

    perfilGuardado = null;

    const almacenamientoSimulado = {
      obtener: async () => perfilGuardado,
      guardar: async (clave: string, valor: any) => {
        perfilGuardado = valor;
      }
    };

    const alertControllerSimulado = {
      create: async () => ({
        present: async () => { }
      })
    };

    await TestBed.configureTestingModule({
      imports: [Tab3Page],
      providers: [
        {
          provide: AlmacenamientoService,
          useValue: almacenamientoSimulado
        },
        {
          provide: AlertController,
          useValue: alertControllerSimulado
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Tab3Page);
    component = fixture.componentInstance;
    fixture.detectChanges();

  });

  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debe guardar los datos del perfil', async () => {

    component.nombre = 'Usuario de prueba';
    component.correo = 'usuario@example.com';
    component.departamento = 'Informatica';
    component.cargo = 'Soporte tecnico';

    await component.guardarPerfil();

    expect(perfilGuardado.nombre).toBe('Usuario de prueba');
    expect(perfilGuardado.cargo).toBe('Soporte tecnico');

  });

  it('debe recuperar el perfil guardado', async () => {

    perfilGuardado = {
      nombre: 'Usuario de prueba',
      correo: 'usuario@example.com',
      departamento: 'Informatica',
      cargo: 'Soporte tecnico'
    };

    await component.ionViewWillEnter();

    expect(component.nombre).toBe('Usuario de prueba');
    expect(component.departamento).toBe('Informatica');

  });

  it('no debe guardar un perfil incompleto', async () => {

    component.nombre = '';
    await component.guardarPerfil();

    expect(perfilGuardado).toBeNull();

  });

});
