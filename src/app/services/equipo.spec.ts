
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { EquipoService } from './equipo';
import { AlmacenamientoService } from './almacenamiento';

describe('EquipoService', () => {
  let service: EquipoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        {
          provide: AlmacenamientoService,
          useValue: {
            obtener: async () => [],
            guardar: async () => { }
          }
        }
      ]
    });

    service = TestBed.inject(EquipoService);
  });

  it('debe crear el servicio', () => {
    expect(service).toBeTruthy();
  });
});
