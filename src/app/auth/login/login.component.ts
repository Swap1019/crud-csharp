import { Component } from '@angular/core';
import { Auth } from '../auth';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TokenStorage } from '../token.storage';
import {RouterLink} from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, HttpClientModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  username: string = '';
  password: string = '';

  constructor(private authService: Auth, private tokenStorage: TokenStorage, private router: Router) {}


  onSubmit() {
    this.authService.login(this.username, this.password).subscribe({
      next: (res) => {
        console.log("Logged in:", res);
        this.tokenStorage.saveTokens(res.accessToken, res.refreshToken);
        console.log("Tokens saved!");
        this.router.navigate(["/"]);
      },
      error: (err) => {
          if (err.status === 401) {
            window.alert("Unauthorized: Invalid username or password.");
            return;
          }
        window.alert("Error: " + (err.error?.message || err.message || "Unknown error"))
      }
    });
  }

}
