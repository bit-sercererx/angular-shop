import { Component, signal, OnInit, Directive } from '@angular/core';
import { ProductModel } from '../../shared/models/product.model';
import { CartService } from '../../core/services/cart';
import { CurrencyPipe, SlicePipe } from '@angular/common';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [SlicePipe, CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart implements OnInit {

  items = signal<ProductModel[]>([]);
  total=signal<number>(0)

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.items.set(this.cartService.getItems());
    console.log(this.items());

    this.total.set(this.cartService.total())

  }

  remove(id: number) {
    this.cartService.removeFromCart(id);
    this.items.set(this.cartService.getItems());
        this.total.set(this.cartService.total())

  }
}
