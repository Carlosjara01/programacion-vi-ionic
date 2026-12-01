
import { TestBed } from '@angular/core/testing';
import { Storage } from '@ionic/storage-angular';
import { AlmacenamientoService } from './almacenamiento';

describe('AlmacenamientoService', () => {
  let service: AlmacenamientoService;

  beforeEach(() => {
    const storageSimulado = {
      create: async () => storageSimulado,
      set: async () => { },
      get: async () => null
    };

    TestBed.configureTestingModule({
      providers: [
        { provide: Storage, useValue: storageSimulado }
      ]
    });

    service = TestBed.inject(AlmacenamientoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
