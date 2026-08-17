import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { ErrorsMessageComponent } from '../../../../../shared/components/errors-message/errors-message.component';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-address',
  imports: [
    ErrorsMessageComponent,
    ReactiveFormsModule
  ],
  templateUrl: './address.component.html',
  styleUrl: './address.component.scss'
})
export class AddressComponent {

  errorMassage: string = '';

  addressForm!: FormGroup;

  cartId: string = '';

  private readonly orderService = inject(OrderService);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);

  isLoading: boolean = false;


  ngOnInit(): void {

    this.activatedRoute.paramMap.subscribe((res) => {
      this.cartId = res.get('id')!;
      console.log('Cart ID:', this.cartId);
    });

    this.initForm();
  }


  initForm(): void {

    this.addressForm = this.fb.group({

      details: new FormControl('', [
        Validators.required
      ]),

      phone: new FormControl('', [
        Validators.required
      ]),

      city: new FormControl('', [
        Validators.required
      ])

    });

  }


  getValues(): void {

    if (this.addressForm.valid) {

      console.log('Address:', this.addressForm.value);

      this.isLoading = true;

      this.orderService
        .creatOrder(this.cartId, this.addressForm.value)
        .subscribe({

          next: (res: any) => {

            console.log('Order Response:', res);

            if (res.status === 'success') {


            this.isLoading = false;
            }
               open(res.session.url,'_self')

          },

        });

    } else {

      this.addressForm.markAllAsTouched();

    }

  }

}
