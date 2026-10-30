import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  FormsModule,
  FormBuilder,
  FormControl,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { Login } from '../../../models/login.model';
import { AccountService } from '../../../services/account.service';
import { LoggedInUser } from '../../../models/logged-in.model';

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
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  http = inject(HttpClient);
  fB = inject(FormBuilder);
  accountService = inject(AccountService);

  userRes: LoggedInUser | undefined | null;
  // error: string | undefined;

  // #region loginFg
  loginFg = this.fB.group({
    userNameCtrl: ['', [Validators.required]],
    passwordCtrl: ['', [Validators.required]],
  });

  get UserNameCtrl(): FormControl {
    return this.loginFg.get('userNameCtrl') as FormControl;
  }

  get PasswordCtrl(): FormControl {
    return this.loginFg.get('passwordCtrl') as FormControl;
  }
  // #endregion

  login(): void {
    let userIn: Login = {
      userName: this.UserNameCtrl.value,
      password: this.PasswordCtrl.value,
    };

    this.accountService.login(userIn).subscribe({
      next: (response: LoggedInUser | null) => {
        console.log(response);

        this.userRes = response;
      },
      // error: (err) => {
      //   console.log(err.error);
      //   this.error = err.error;
      // }
    });
  }
}