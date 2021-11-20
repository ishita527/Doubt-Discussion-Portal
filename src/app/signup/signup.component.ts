import { ToastService } from './../component/toast/toast.service';
import { ToastComponent } from './../component/toast/toast.component';
import { FirebaseService } from './../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
// import { stringify } from 'querystring';
// import { visitLexicalEnvironment } from 'typescript';


@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {

  signup_form: any;

  constructor(private fbs: FirebaseService, private toastr: ToastService) { }

  ngOnInit(): void {
    this.signup_form = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(8)]),
      repassword: new FormControl('', [Validators.required, Validators.minLength(8)]),
      role: new FormControl('', [Validators.required])
    })
  }



  signup(){
   var data = {
     email: this.signup_form.get('email').value,
     password: this.signup_form.get('password').value
    //  role: role.value
   }

   console.log(data);

   this.fbs.addUser(data).then((userCredential) => {
       const user = userCredential.user
       this.fbs.addUserRole(user.uid, this.signup_form.get('role').value).then(() =>{
         console.log('success')
       }, () => {
         console.log('error')
       })
       console.log(user);
    }).catch((error) =>{
      console.log(error);
    });
   }
}
