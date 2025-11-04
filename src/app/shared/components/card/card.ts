import { Component, input } from '@angular/core';
import { ProductModel } from '../../models/product.model';
import { CartService } from '../../../core/services/cart';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [SlicePipe],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card {
  products=input<ProductModel>()
  constructor(private cartService:CartService){}

  addCartItem(item:ProductModel){
    this.cartService.addToCart(item)
  }



}
