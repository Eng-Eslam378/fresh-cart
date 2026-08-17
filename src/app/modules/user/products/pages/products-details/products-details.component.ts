import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { CartService } from '../../../cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { products } from '../../../../broducts';
import { CurrencyPipe } from '@angular/common';
import { AddressComponent } from "../../../orders/pages/address/address.component";
import { ProductsComponent } from "../products/products.component";

@Component({
  selector: 'app-products-details',
  imports: [CurrencyPipe, AddressComponent, ProductsComponent],
  templateUrl: './products-details.component.html',
  styleUrl: './products-details.component.scss'
})
export class ProductsDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly productsService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly toastr = inject(ToastrService);

  product: products | null = null;
  selectedImage: string = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.productsService.getAllProductsById(id).subscribe({
      next: (res: any) => {
        this.product = res.data;
        this.selectedImage = res.data.imageCover;
      }
    });
  }

  selectImage(img: string): void {
    this.selectedImage = img;
  }

  addToCart(id: string): void {
    this.cartService.addProductToCart(id).subscribe({
      next: (res: any) => {
        if (res.status === 'success') {
          this.toastr.success(res.message, '', {
            progressBar: true,
            timeOut: 800
          });
        }
      }
    });
  }
}
