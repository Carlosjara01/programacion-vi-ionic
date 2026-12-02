
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AlmacenamientoService } from '../services/almacenamiento';

export const perfilGuard: CanActivateFn = async (route, state) => {

  const almacenamiento = inject(AlmacenamientoService);
  const router = inject(Router);

  try {

    const perfil = await almacenamiento.obtener('perfil');

    if (perfil && perfil.nombre && perfil.correo &&
      perfil.departamento && perfil.cargo) {

      return true;

    }

    return router.createUrlTree(['/tabs/perfil']);

  } catch {

    return router.createUrlTree(['/tabs/perfil']);

  }

};
