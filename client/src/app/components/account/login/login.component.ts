import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormControl, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { LoggedIn } from '../../../models/logged-in.model';
import { Login } from '../../../models/login.model';
import { AccountService } from '../../../services/account.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatRadioModule,
    RouterLink
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  http = inject(HttpClient);
  fB = inject(FormBuilder);
  accountService = inject(AccountService);

  userRes: LoggedIn | undefined;

  loginFg = this.fB.group({
    userNameCtrl: ['', Validators.required],
    passwordCtrl: ['', Validators.required],
  });

  get UserNameCtrl(): FormControl {
    return this.loginFg.get('userNameCtrl') as FormControl;
  }

  get PasswordCtrl(): FormControl {
    return this.loginFg.get('passwordCtrl') as FormControl;
  }

  login(): void {
    let userIn: Login = {
      userName: this.UserNameCtrl.value,
      password: this.PasswordCtrl.value,
    };

    this.accountService.login(userIn).subscribe({
      next: (res: LoggedIn) => {
        let userIn = JSON.stringify(res)

        localStorage.setItem('userInput:', userIn);

        console.log(res);

        this.userRes = res;
      },
    });
  }
}