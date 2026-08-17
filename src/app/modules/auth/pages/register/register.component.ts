import { Component, inject } from '@angular/core';
import{AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { ErrorsMessageComponent } from "../../../../shared/components/errors-message/errors-message.component";
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, ErrorsMessageComponent],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  errorMassage :string=""

  private readonly authService=inject(AuthService)
   private readonly router=inject(Router)
  private readonly fb=inject(FormBuilder )
   isLoading:boolean=false
authForm=this.fb.group({
  email: ['',[Validators.required,Validators.maxLength(30),Validators.minLength(2),Validators.email]],
  password: ['',[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
  rePassword : ['',[Validators.required]],
  name : ['',[Validators.required,Validators.maxLength(20),Validators.minLength(2)]],

},{validators:this.checkPasswordValidator})

checkPasswordValidator(control:AbstractControl){

  if(control.get('password')?.value==control.get('rePassword')?.value){
   return null
  }else{
    return {
      mismatch:true
    }
  }


}

getValues(){

if(this.authForm.valid){
   console.log(this.authForm.value)//send to API
   this.isLoading = true;
   this.authService.register(this.authForm.value).subscribe({
    next:(res)=>{
      console.log(res)
      if(res.message=='success'){
        this.router.navigate(['/login'])
        this.isLoading = false;

      }
    },
    error:(err)=>{
      console.log(err)
     this.errorMassage = err.error.message;
     this.isLoading = false;
    }
   }) 

}else{
  // this.authForm.get('rePassword')?.setValue
  this.authForm.markAllAsTouched()
}
}

}

