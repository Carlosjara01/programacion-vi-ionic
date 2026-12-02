
import { TestBed } from '@angular/core/testing';
import {
  HttpClient,
  HttpErrorResponse,
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { httpInterceptor } from './http-interceptor';

describe('httpInterceptor', () => {

  let http: HttpClient;
  let httpTesting: HttpTestingController;

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(
          withInterceptors([httpInterceptor])
        ),
        provideHttpClientTesting()
      ]
    });

    http = TestBed.inject(HttpClient);
    httpTesting = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('debe permitir una solicitud HTTP GET', () => {

    http.get('assets/data/equipos.json').subscribe();

    const solicitud = httpTesting.expectOne(
      'assets/data/equipos.json'
    );

    expect(solicitud.request.method).toBe('GET');

    solicitud.flush([]);

  });

  it('debe devolver correctamente la respuesta HTTP', () => {

    const equipos = [
      { id: 1, nombre: 'Notebook' }
    ];

    http.get('assets/data/equipos.json').subscribe({
      next: respuesta => {
        expect(respuesta).toEqual(equipos);
      }
    });

    const solicitud = httpTesting.expectOne(
      'assets/data/equipos.json'
    );

    solicitud.flush(equipos);

  });

  it('debe propagar los errores HTTP', () => {

    http.get('assets/data/equipos.json').subscribe({
      next: () => {
        throw new Error('Se esperaba un error HTTP');
      },
      error: (error: HttpErrorResponse) => {
        expect(error.status).toBe(404);
      }
    });

    const solicitud = httpTesting.expectOne(
      'assets/data/equipos.json'
    );

    solicitud.flush('Archivo no encontrado', {
      status: 404,
      statusText: 'Not Found'
    });

  });

});
