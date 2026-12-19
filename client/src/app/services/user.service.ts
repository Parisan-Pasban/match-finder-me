import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AppUser } from '../models/app-user.model';
import { Observable } from 'rxjs';
import { Member } from '../models/member.model';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  http = inject(HttpClient);
  private _baseApiUrl: string = environment.baseApiUrl + 'user/';

  updateById(userId: string, userInput: AppUser): Observable<Member> {
    let response$: Observable<Member> = this.http.put<Member>(this._baseApiUrl + '/update-by-id/' + userId, userInput);
    
    return response$;
  } 
}