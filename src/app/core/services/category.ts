import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ResCategory } from '../../shared/models/product.model';

@Injectable({
  providedIn: 'root',
})
export class Category {
    private API ="https://api.escuelajs.co/api/v1"
  constructor(private http:HttpClient){}

  GetAllCategories():Observable<ResCategory[]>{
    return this.http.get<ResCategory[]>(`${this.API}/categories`).pipe(tap(res=>res))
  }

}
