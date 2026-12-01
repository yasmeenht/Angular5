import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styles: ['aside { padding: 1rem; background: #eef3f8; }'],
})
export class HomeComponent implements OnInit {
  private readonly productService = inject(ProductService);
  featuredProducts: Product[] = [];
  total = 0;
  available = 0;

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe(products => {
      this.featuredProducts = products.slice(0, 3);
    });

    this.productService.getProductCount().subscribe(count => {
      this.total = count.total;
      this.available = count.available;
    });
  }
}
