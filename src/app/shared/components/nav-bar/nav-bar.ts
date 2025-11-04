import { Component, computed, signal } from '@angular/core';
import { Auth } from '../../../core/services/auth';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
})
export class NavBar {
  constructor(private auth:Auth){}

 get isLoggedIn(): boolean {
    return !!localStorage.getItem('access_token');
  }


  logOut(){
    this.auth.logOut()
  }

}
