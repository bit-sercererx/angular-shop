import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  const token = localStorage.getItem('access_token');

  if (token) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
