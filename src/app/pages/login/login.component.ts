import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

 @Component({
   selector: 'app-login',
   standalone: true,
   imports: [FormsModule],
   templateUrl: './login.component.html',
   styleUrl: './login.css'
 })
export class LoginComponent {

  username='';
  password='';

  constructor(
    private auth:AuthService,
    private router:Router
  ){}

  login() {

      const data = {
        username: this.username,
        password: this.password
      };

      this.auth.login(data)
        .subscribe((res: any) => {
console.log(res);
          localStorage.setItem(
            'token',
            res.token
          );

          this.router.navigate(['/dashboard']);
        });

  }
}
