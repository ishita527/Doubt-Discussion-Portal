import { ToastService } from './../component/toast/toast.service';
import { ToastComponent } from './../component/toast/toast.component';
import { FirebaseService } from './../services/firebase.service';
import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {

  constructor(private fbs: FirebaseService, private toastr: ToastService) { }

  ngOnInit(): void {
  }

  signup(firstName: any, lastName: any, email: any, password: any, repassword: any, role: any){
   var data = {
     first_name: firstName.value,
     last_name: lastName.value,
     email: email.value,
     password: password.value,
     role: role.value
   }

   this.fbs.addUser(data).then(() => {
       console.log('success');
    }, () => {
       console.log('error');
    });
   }

}
