import { Component, inject, OnInit, HostListener } from '@angular/core';
import { products } from '../../../../broducts';
import { CartService } from '../../../cart/services/cart.service';
import { ProductsService } from '../../services/products.service';
import { ToastrService } from 'ngx-toastr';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [RouterLink, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  private readonly productService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly toastr = inject(ToastrService);
  private readonly router = inject(Router);

  allProducts: products[] = [];
  searchTerm: string = '';
  showSuggestions: boolean = false;
  activeIndex: number = -1;

  // Max suggestions shown in dropdown
  readonly MAX_SUGGESTIONS = 6;

  get suggestions(): products[] {
    if (!this.searchTerm.trim()) return [];
    const term = this.searchTerm.toLowerCase().trim();
    return this.allProducts
      .filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.category.name.toLowerCase().includes(term) ||
        p.brand.name.toLowerCase().includes(term)
      )
      .slice(0, this.MAX_SUGGESTIONS);
  }

  get filteredProducts(): products[] {
    if (!this.searchTerm.trim()) return this.allProducts;
    const term = this.searchTerm.toLowerCase().trim();
    return this.allProducts.filter(p =>
      p.title.toLowerCase().includes(term) ||
      p.category.name.toLowerCase().includes(term) ||
      p.brand.name.toLowerCase().includes(term)
    );
  }

  // Highlight the matched part in suggestion title
  highlight(text: string): string {
    if (!this.searchTerm.trim()) return text;
    const escaped = this.searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(`(${escaped})`, 'gi'), '<mark class="bg-green-100 text-green-700 rounded px-0.5">$1</mark>');
  }

  onInput(): void {
    this.showSuggestions = true;
    this.activeIndex = -1;
  }

  onFocus(): void {
    if (this.searchTerm.trim()) {
      this.showSuggestions = true;
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (!this.showSuggestions || this.suggestions.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex = Math.min(this.activeIndex + 1, this.suggestions.length - 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex = Math.max(this.activeIndex - 1, -1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (this.activeIndex >= 0) {
        this.selectSuggestion(this.suggestions[this.activeIndex]);
      } else {
        this.closeSuggestions();
      }
    } else if (event.key === 'Escape') {
      this.closeSuggestions();
    }
  }

  selectSuggestion(product: products): void {
    this.searchTerm = product.title;
    this.closeSuggestions();
    this.router.navigate(['/products-details', product._id]);
  }

  closeSuggestions(): void {
    this.showSuggestions = false;
    this.activeIndex = -1;
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.closeSuggestions();
  }

  // Close dropdown when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.search-wrapper')) {
      this.closeSuggestions();
    }
  }

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (res: any) => {
        this.allProducts = res.data;
      }
    });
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
