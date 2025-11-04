import { Component, signal } from '@angular/core';
import { Category } from '../../../core/services/category';
import { CategoryCard } from "../../../shared/components/category-card/category-card";
import { ResCategory } from '../../../shared/models/product.model';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-categories',
  imports: [CategoryCard, RouterLink],
  templateUrl: './categories.html',
  styleUrl: './categories.scss',
})
export class Categories {

  constructor(private CategoriesServices:Category){}

  categories=signal<ResCategory[]>([])

  getCategory(){
    this.CategoriesServices.GetAllCategories().subscribe({next:res=>console.log(this.categories.set(res)), error:err=>console.log(err)

    }
    )
  }
  ngOnInit(){
    this.getCategory()
  }

}
