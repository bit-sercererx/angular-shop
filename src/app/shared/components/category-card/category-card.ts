import { Component, input } from '@angular/core';
import { Category } from '../../models/product.model';

@Component({
  selector: 'app-category-card',
  imports: [],
  templateUrl: './category-card.html',
  styleUrl: './category-card.scss',
})
export class CategoryCard {

  category=input<Category>()



}
