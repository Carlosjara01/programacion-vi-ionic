
import { TestBed } from '@angular/core/testing';
import { Router, UrlTree, provideRouter } from '@angular/router';
import { AlmacenamientoService } from '../services/almacenamiento';
import { perfilGuard } from './perfil-guard';

describe('perfilGuard', () => {

  let perfilGuardado: any;
  let errorStorage: boolean;

  beforeEach(() => {

    perfilGuardado = null;
    errorStorage = false;

    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: AlmacenamientoService,
          useValue: {
            obtener: async () => {
              if (errorStorage) {
                throw new Error('Error de almacenamiento');
              }

              return perfilGuardado;
            }
          }
        }
      ]
    });

  });

  it('debe permitir el acceso con un perfil completo', async () => {

    perfilGuardado = {
      nombre: 'Usuario de prueba',
      correo: 'usuario@correo.com',
      departamento: 'Informatica',
      cargo: 'Soporte tecnico'
    };

    const resultado = await TestBed.runInInjectionContext(
      () => perfilGuard({} as any, {} as any)
    );

    expect(resultado).toBe(true);

  });

  it('debe redirigir a perfil cuando no existe un perfil guardado', async () => {

    const resultado = await TestBed.runInInjectionContext(
      () => perfilGuard({} as any, {} as any)
    );

    const router = TestBed.inject(Router);

    expect(router.serializeUrl(resultado as UrlTree))
      .toBe('/tabs/perfil');

  });

  it('debe redirigir a perfil si ocurre un error de almacenamiento', async () => {

    errorStorage = true;

    const resultado = await TestBed.runInInjectionContext(
      () => perfilGuard({} as any, {} as any)
    );

    const router = TestBed.inject(Router);

    expect(router.serializeUrl(resultado as UrlTree))
      .toBe('/tabs/perfil');

  });

});
