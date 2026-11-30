
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { EquipoService } from './equipo';

describe('EquipoService', () => {
  let service: EquipoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });

    service = TestBed.inject(EquipoService);
  });

  it('debe crear el servicio', () => {
    expect(service).toBeTruthy();
  });
});
