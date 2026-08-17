import { Component, inject } from '@angular/core';
import { ErrorsMessageComponent } from "../../../../shared/components/errors-message/errors-message.component";
import { ɵInternalFormsSharedModule, ReactiveFormsModule, FormGroup, FormControl, AbstractControl, Validators } from "@angular/forms";
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, ErrorsMessageComponent, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  errorMassage :string=""

  private readonly authService=inject(AuthService)
   private readonly router=inject(Router)
   isLoading:boolean=false
authForm=new FormGroup({
  email: new FormControl('',[Validators.required,Validators.maxLength(30),Validators.minLength(2),Validators.email]),
  password: new FormControl('',[Validators.required,Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
 
})



getValues(){

if(this.authForm.valid){
   console.log(this.authForm.value)//send to API
   this.isLoading = true;
   this.authService.login(this.authForm.value).subscribe({
    next:(res)=>{
      console.log(res)
      if(res.message=='success'){
        this.authService.saveToken(res.token)
        this.router.navigate(['/home'])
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
isShowPassword:boolean=true
showPassword(){
 this.isShowPassword=!this.isShowPassword
}

}


