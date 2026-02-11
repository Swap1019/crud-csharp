import { Component } from '@angular/core';
import { TokenStorage } from '../token.storage';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  standalone: true,
  template: ''
})
export class LogoutComponent {
  constructor(private tokenStorage: TokenStorage, private router: Router) {
    this.tokenStorage.clear();
    this.router.navigate(['/auth/login']);
  }
}
