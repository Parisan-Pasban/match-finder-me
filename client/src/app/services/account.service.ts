import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoggedIn } from '../models/logged-in.model';
import { AppUser } from '../models/app-user.model';
import { Login } from '../models/login.model';
import { Member } from '../models/member.model';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private _http = inject(HttpClient);

  private _baseApiUrl: string = 'http://localhost:5000/api/account/';

  register(userInput: AppUser): Observable<LoggedIn> {
    let result$: Observable<LoggedIn> = this._http.post<LoggedIn>(this._baseApiUrl + 'register', userInput);

    return result$;
  }

  login(userInput: Login): Observable<LoggedIn> {
    let result$: Observable<LoggedIn> = this._http.post<LoggedIn>(this._baseApiUrl + 'login', userInput);

    return result$;
  }

  getAll(): Observable<Member[]> {
    let result$: Observable<Member[]> = this._http.get<Member[]>(
      'http://localhost:5000/api/member/get-all'
    );

    return result$;
  }
}