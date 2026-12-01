import { Component, inject, OnInit } from '@angular/core';
import { Product as ProductModel } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product',
  standalone: false,
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product implements OnInit {
  private readonly productService = inject(ProductService);
  products: ProductModel[] = [];

  ngOnInit(): void {
    this.loadProducts();
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
    this.loadProducts();
  }

  private loadProducts(): void {
    this.productService.getProductsObservable().subscribe(products => {
      this.products = products;
    });
  }
}
