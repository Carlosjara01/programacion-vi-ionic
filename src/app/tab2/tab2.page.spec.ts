
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { AlertController } from '@ionic/angular';

import { Tab2Page } from './tab2.page';
import { EquipoService } from '../services/equipo';

describe('Tab2Page', () => {

  let component: Tab2Page;
  let fixture: ComponentFixture<Tab2Page>;

  beforeEach(async () => {

    const equipoServiceSimulado = {
      agregarEquipo: async () => { }
    };

    const alertControllerSimulado = {
      create: async () => ({
        present: async () => { }
      })
    };

    await TestBed.configureTestingModule({
      imports: [Tab2Page],
      providers: [
        {
          provide: EquipoService,
          useValue: equipoServiceSimulado
        },
        {
          provide: AlertController,
          useValue: alertControllerSimulado
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Tab2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
