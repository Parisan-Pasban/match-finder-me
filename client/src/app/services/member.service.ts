import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Member } from '../models/member.model';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  http = inject(HttpClient);
  private _baseApiUrl: string = environment.baseApiUrl + 'user/';

  getAll(): Observable<Member[]> {
    let result$: Observable<Member[]> = this.http.get<Member[]>(this._baseApiUrl + 'get-all');

    return result$;
  }

  getByUserName(userName: string): Observable<Member> {
    let response$: Observable<Member> = this.http.get<Member>(this._baseApiUrl + 'get-by-username/' + userName);

    return response$;
  }
}