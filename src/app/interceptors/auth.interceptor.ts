import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_BASE_URL } from '../tokens/api-base-url.token';
import { Router } from '@angular/router';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const baseUrl = inject(API_BASE_URL);
  const router = inject(Router);
  const token = localStorage.getItem('auth_token');

  const isApiRequest = req.url.startsWith(baseUrl);

  const isAuthRequest =
    req.url.includes('/auth/login') || req.url.includes('/auth/register');

  const authReq =
    token && isApiRequest && !isAuthRequest
      ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : req;

  return next(authReq).pipe(
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse && err.status === 401) {
        localStorage.removeItem('auth_token');
        const currentPath = location.pathname + location.search;
        router.navigate(['/login'], { queryParams: { redirect: currentPath } });
      }
      return throwError(() => err);
    })
  );
};
