import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivate, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { TokenStorage } from './token.storage';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {

  constructor(
    private router: Router,
    private tokenStorage: TokenStorage,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  canActivate(): boolean | Observable<boolean> {
    // Skip auth check during SSR
    if (!isPlatformBrowser(this.platformId)) {
      return true;
    }
    
    const token = this.tokenStorage.getAccessToken();    
    if (!token) {
      
      this.router.navigate(['/auth/login']);
      return false;
    }

    if (this.tokenStorage.isTokenExpired(token)) {
      return this.tokenStorage.refreshToken().pipe(
        map(() => true),
        catchError(() => {
          this.tokenStorage.clear();
          this.router.navigate(['/auth/login']); 
          return of(false);
        })
      );
    }

    return true;
  }
}
