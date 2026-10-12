import { HttpClient } from '@angular/common/http';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { map, Observable } from 'rxjs';
import { LoggedIn } from '../models/logged-in.model';
import { AppUser } from '../models/app-user.model';
import { Login } from '../models/login.model';
import { Member } from '../models/member.model';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private _http = inject(HttpClient);
  platformId = inject(PLATFORM_ID);

  private _baseApiUrl: string = 'http://localhost:5000/api/account/';

  register(userInput: AppUser): Observable<LoggedIn | null> {
    let result$: Observable<LoggedIn | null> = this._http.post<LoggedIn>(this._baseApiUrl + 'register', userInput).pipe(map(res => {
      if (res) {
        this.setCurrentUser(res);

        return res;
      }

      return null;
    }))

    return result$;
  }

  login(userInput: Login): Observable<LoggedIn | null> {
    let result$: Observable<LoggedIn | null> = this._http.post<LoggedIn>(this._baseApiUrl + 'login', userInput).pipe(map(res => {
      if (res) {
        this.setCurrentUser(res);

        return res;
      }

      return null;
    }));

    return result$;
  }

  getAll(): Observable<Member[]> {
    let result$: Observable<Member[]> = this._http.get<Member[]>(
      'http://localhost:5000/api/member/get-all'
    );

    return result$;
  }

  setCurrentUser(loggedInUser: LoggedIn): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('userInput', JSON.stringify(loggedInUser));
    }
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.clear();

    }
  }
}