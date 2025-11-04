import { RegisterRequest, User } from './../../shared/models/user.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
interface TokenResponse {
  access_token: string;
  refresh_token: string;
}
@Injectable({
  providedIn: 'root',
})

export class Auth {

private API ="https://api.escuelajs.co/api/v1"


constructor(private http:HttpClient){}
  login(email:string,password:string):Observable<string>{
   return this.http.post<TokenResponse>(`${this.API}/auth/login`, {email,password})
   .pipe(
  tap(res => {
    localStorage.setItem('access_token', res.access_token);
    localStorage.setItem('refresh_token', res.refresh_token);
  }),
  map(res => res.access_token)
)

  }

  register(payload:RegisterRequest):Observable<User>{
    return this.http.post<User>(`${this.API}/users/`,payload).pipe(
      tap(res=>{console.log(res);
      })
    )
  }

  logOut(){
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  console.log('🚪 Logged out successfully');  }

}
