import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { map, Observable } from 'rxjs';
import { LoggedInUser } from '../models/logged-in.model';
import { AppUser } from '../models/app-user.model';
import { Login } from '../models/login.model';
import { Member } from '../models/member.model';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private _http = inject(HttpClient);
  router = inject(Router);
  platformId = inject(PLATFORM_ID);

  loggedInUserSig = signal<LoggedInUser | null>(null);

  private _baseApiUrl: string = environment.baseApiUrl + 'user/';

  register(userInput: AppUser): Observable<LoggedInUser | null> {
    let result$: Observable<LoggedInUser | null> = this._http
      .post<LoggedInUser>(this._baseApiUrl + 'register', userInput)
      .pipe(
        map((response) => {
          if (response) {
            this.setCurrentUser(response);
          }

          this.router.navigateByUrl('/members/member-list')

          return null;
        }),
      );

    return result$;
  }

  login(userInput: Login): Observable<LoggedInUser | null> {
    let result$: Observable<LoggedInUser | null> = this._http
      .post<LoggedInUser>(this._baseApiUrl + 'login', userInput)
      .pipe(
        map((res) => {
          if (res) {
            this.setCurrentUser(res);

            this.router.navigateByUrl('/members/member-list')

            return res;
          }


          return null;
        }),
      );

    return result$;
  }

  setCurrentUser(loggedInUser: LoggedInUser): void {
    this.loggedInUserSig.set(loggedInUser);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('loggedIn', JSON.stringify(loggedInUser));
    }
  }

  logout(): void {
    this.loggedInUserSig.set(null);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.clear();
    }

    this.router.navigateByUrl('account/login');
  }
}