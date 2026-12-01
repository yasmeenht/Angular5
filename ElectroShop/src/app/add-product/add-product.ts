import { Component, inject } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styles: ['form { display: grid; gap: 0.75rem; max-width: 24rem; }'],
})
export class AddProductComponent {
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);

  saveProduct(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const product: Product = {
      name: form.value.name,
      description: form.value.description,
      price: form.value.price,
      category: form.value.category,
      image: form.value.image,
      isAvailable: form.value.isAvailable,
      discount: form.value.discount,
      id: this.productService.getNextProductId(),
    };

    this.productService.addProduct(product);
    this.router.navigate(['/products']);
  }
}
