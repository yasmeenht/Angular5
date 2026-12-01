import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: "Laptop",
      price: 750,
      description: "High-performance laptop",
      image: "images/product-placeholder.svg",
      category: "Computers",
      isAvailable: true,
      discount: 10
    },
    {
      id: 2,
      name: "Phone",
      price: 500,
      description: "Modern smartphone",
      image: "images/product-placeholder.svg",
      category: "Mobiles",
      isAvailable: true,
      discount: 5
    },
    {
      id: 3,
      name: "Tablet",
      price: 300,
      description: "Portable touchscreen tablet",
      image: "images/product-placeholder.svg",
      category: "Computers",
      isAvailable: false,
      discount: 0
    },
    {
      id: 4,
      name: "Headphones",
      price: 80,
      description: "Wireless headphones",
      image: "images/product-placeholder.svg",
      category: "Accessories",
      isAvailable: true,
      discount: 15
    },
    {
      id: 5,
      name: "Keyboard",
      price: 45,
      description: "Mechanical keyboard",
      image: "images/product-placeholder.svg",
      category: "Accessories",
      isAvailable: true,
      discount: 0
    },
    {
      id: 6,
      name: "Mouse",
      price: 25,
      description: "Wireless mouse",
      image: "images/product-placeholder.svg",
      category: "Accessories",
      isAvailable: true,
      discount: 5
    },
    {
      id: 7,
      name: "Monitor",
      price: 200,
      description: "Full HD monitor",
      image: "images/product-placeholder.svg",
      category: "Computers",
      isAvailable: false,
      discount: 10
    },
    {
      id: 8,
      name: "Smartwatch",
      price: 120,
      description: "Fitness tracking smartwatch",
      image: "images/product-placeholder.svg",
      category: "Wearables",
      isAvailable: true,
      discount: 20
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.getProducts());
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  getNextProductId(): number {
    return Math.max(0, ...this.products.map(product => product.id)) + 1;
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    this.products = this.products.map(product =>
      product.id === id ? { ...updatedProduct, id } : product,
    );
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(product => product.id !== id);
  }

  getProductCount(): Observable<{ total: number; available: number }> {
    return of({
      total: this.products.length,
      available: this.products.filter(product => product.isAvailable).length,
    });
  }
}
