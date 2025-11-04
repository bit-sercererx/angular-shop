import { Component, signal } from '@angular/core';
import { Card } from '../../../shared/components/card/card';
import { Product } from '../../../core/services/product';
import { ProductModel } from '../../../shared/models/product.model';
import { routes } from '../../../app.routes';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-list-prodect',
  imports: [Card],
  templateUrl: './list-prodect.html',
  styleUrl: './list-prodect.scss',
})
export class ListProdect {
  constructor(private productService: Product ,private router:ActivatedRoute) {}
 products=signal<ProductModel[]>([])
 productsId=('')
  getProduct() {
    this.productService
      .getProduct()
      .subscribe({ next: (res) => this.products.set(res), error: (err) => console.log(err) });
  }
   getProductById() {
    this.productService
      .getProductByCategory(this.productsId)
      .subscribe({ next: (res) => this.products.set(res), error: (err) => console.log(err) });
  }

ngOnInit() {
  this.router.params.subscribe(params => {
    this.productsId = params['id'];
    if (this.productsId) {
      this.getProductById();
    } else {
      this.getProduct();
    }
  });
}}

