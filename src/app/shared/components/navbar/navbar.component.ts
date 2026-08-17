import { Component, inject, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../../modules/auth/services/auth.service';
import { AsyncPipe, NgPlural } from "@angular/common";
import { CartService } from '../../../modules/user/cart/services/cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLink, RouterLinkActive, NgPlural, AsyncPipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  @Input() authType: string="";
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);
  cartCount$ = this.cartService.cartCount$;
  isMobileMenuOpen: boolean = false;

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  logOut() {
    this.authService.isLoggedOut();
  }

  ngOnInit() {
    console.log(this.authService.decodeToken());
    // Load initial cart count when user is logged in
    if (this.authService.isLoggedIn()) {
      this.cartService.getLoggedUserCart().subscribe();
    }
  }
}
