import { Component, EventEmitter, Input, input, Output } from '@angular/core';
import { products } from '../../../../broducts';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
  @Input() product:products = {} as products
  @Output() addToCart: EventEmitter<string>= new EventEmitter<string>();
  onAddToCart() {
    this.addToCart.emit(this.product._id);
  }

}
