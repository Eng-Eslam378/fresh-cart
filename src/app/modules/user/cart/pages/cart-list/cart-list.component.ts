import { Component, inject, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CartItemComponent } from "../../components/cart-item/cart-item.component";
import { Cart } from '../../models/cart.interface';
import { CartService } from '../../services/cart.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-cart-list',
  
  imports: [CartItemComponent, RouterLink],
  templateUrl: './cart-list.component.html',
  styleUrl: './cart-list.component.scss'
})
export class CartListComponent implements OnInit {

cartDetails:Cart={} as Cart;
isLoaded: boolean = false;
 private readonly cartService=inject(CartService);
 private readonly toster=inject(ToastrService); 


  ngOnInit(): void {
    this.loadCartItems();
  }
  loadCartItems(){
  this.cartService.getLoggedUserCart().subscribe({
  next:(res)=>{
   this.cartDetails=res
    this.isLoaded=true;
  }
  })

  }
  removeItem(productId:string){
    this.cartService.removeItem(productId).subscribe({
      next:(res)=>{
        this.toster.success("Item Removed Successfully");
        this.cartDetails=res
      }
    })
  }

    updateQuantity(productId:string ,count:number){
    this.cartService.updateQuantity(productId,count).subscribe({
      next:(res)=>{
        this.toster.success("Product Updated!","",{
          progressBar:true,
        timeOut:800
        });
        this.cartDetails=res
      }
    })
  }
clearCart(){
  this.cartService.clearCart().subscribe({
    next:(res)=>{
      console.log(res)
      if(res.message=='success'){
        this.loadCartItems()
      }
    }
  })
}

}
