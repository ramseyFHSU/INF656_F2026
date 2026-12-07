import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from './auth.service';

export const requireAuthGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.currentUser()) {
    return true;
  }

  return auth.getCurrentUser().pipe(
    map(() => true),
    catchError(() =>
      of(
        router.createUrlTree(['/sign-in'], {
          queryParams: { returnUrl: state.url },
        }),
      ),
    ),
  );
};

export const guestOnlyGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.currentUser()) {
    return router.createUrlTree(['/products']);
  }

  return auth.getCurrentUser().pipe(
    map(() => router.createUrlTree(['/products'])),
    catchError(() => of(true)),
  );
};
