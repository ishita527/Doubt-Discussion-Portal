
import { FirebaseService } from './../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
// import { stringify } from 'querystring';
// import { visitLexicalEnvironment } from 'typescript';


@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {

  signup_form: any;

  constructor(private fbs: FirebaseService) { }

  ngOnInit(): void {
    this.signup_form = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required, Validators.minLength(8)]),
      repassword: new FormControl('', [Validators.required, Validators.minLength(8)]),
      role: new FormControl('', [Validators.required])
    })
  }



  signup(){
    if(this.signup_form.invalid){
      Swal.fire('Fill the details properly!')
      return;
    }

    if(this.signup_form.get('password').value != this.signup_form.get('repassword').value){
      Swal.fire('Passwords dont match');
      return;
    }
   var data = {
     email: this.signup_form.get('email').value,
     password: this.signup_form.get('password').value
    //  role: role.value
   }

   this.fbs.addUser(data).then((userCredential) => {
       Swal.fire('Successfully signed up! Go to login page to login');
       let user = userCredential.user;
       if(user != null){
       this.fbs.addUserRole(user.uid, this.signup_form.get('role').value).then(() =>{
         console.log('success');
       }, () => {
         console.log('error');
       })
      }
    }, (err) => {
      console.log();
      Swal.fire(err.message)
    })

}

}


