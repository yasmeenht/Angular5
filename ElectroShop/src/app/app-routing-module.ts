import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddProductComponent } from './add-product/add-product';
import { HomeComponent } from './home/home';
import { Product } from './product/product';
import { ProductDetailsComponent } from './product-details/product-details';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: Product },
  { path: 'products/:id', component: ProductDetailsComponent },
  { path: 'add-product', component: AddProductComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
