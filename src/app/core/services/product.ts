import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { User } from '../../shared/models/user.model';
import { ProductModel } from '../../shared/models/product.model';

@Injectable({
  providedIn: 'root',
})
export class Product {
  constructor(private http:HttpClient){}
  private API ="https://api.escuelajs.co/api/v1"

  getProduct():Observable<ProductModel[]>{
    return this.http.get<ProductModel[]>(`${this.API}/products`).pipe(tap((res)=>res))
  }

  getProductByCategory(id:string):Observable<ProductModel[]>{
        return this.http.get<ProductModel[]>(`${this.API}/categories/${id}/products`).pipe(tap((res)=>res))


  }
}
