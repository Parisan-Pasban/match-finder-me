import { Component, inject } from '@angular/core';
import { LoggedIn } from '../../../models/logged-in.model';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppUser } from '../../../models/app-user.model';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { AccountService } from '../../../services/account.service';
import { RouterLink } from "@angular/router";


@Component({
  selector: 'app-register',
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
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  http = inject(HttpClient);
  fB = inject(FormBuilder);
  accountService = inject(AccountService);

  userRes: LoggedIn | undefined;

  // #region registerFg
  registerFg = this.fB.group({
    emailCtrl: ['', Validators.required],
    userNameCtrl: ['', Validators.required],
    passwordCtrl: ['', Validators.required],
    confirmPasswordCtrl: ['', Validators.required],
    ageCtrl: ['', Validators.required],
    genderCtrl: ['', Validators.required],
    cityCtrl: ['', Validators.required],
    countryCtrl: ['', Validators.required],
  });

  get EmailCtrl(): FormControl {
    return this.registerFg.get('emailCtrl') as FormControl;
  }

  get UserNameCtrl(): FormControl {
    return this.registerFg.get('userNameCtrl') as FormControl;
  }

  get PasswordCtrl(): FormControl {
    return this.registerFg.get('passwordCtrl') as FormControl;
  }
  get ConfirmPasswordCtrl(): FormControl {
    return this.registerFg.get('confirmPasswordCtrl') as FormControl;
  }

  get AgeCtrl(): FormControl {
    return this.registerFg.get('ageCtrl') as FormControl;
  }

  get GenderCtrl(): FormControl {
    return this.registerFg.get('genderCtrl') as FormControl;
  }

  get CityCtrl(): FormControl {
    return this.registerFg.get('cityCtrl') as FormControl;
  }

  get CountryCtrl(): FormControl {
    return this.registerFg.get('countryCtrl') as FormControl;
  }
  // #endregion

  register(): void {
    let appUser: AppUser = {
      email: this.EmailCtrl.value,
      userName: this.UserNameCtrl.value,
      password: this.PasswordCtrl.value,
      confirmPassword: this.ConfirmPasswordCtrl.value,
      age: this.AgeCtrl.value,
      gender: this.GenderCtrl.value,
      city: this.CityCtrl.value,
      country: this.CountryCtrl.value,
    };

    this.accountService.register(appUser).subscribe({
      next: (res: LoggedIn) => {
        let userIn = JSON.stringify(res);

        localStorage.setItem('userInput:', userIn);

        console.log(res);

        this.userRes = res;

      }
    });
  }
}