import { FirebaseService } from './../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import { ThrowStmt } from '@angular/compiler';
import { Router } from '@angular/router';
// import { stringify } from 'querystring';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private fbs: FirebaseService, private router: Router ) {}

  ngOnInit(): void {
  }

  login(email: any, password: any){
    this.fbs.login(email.value, password.value).then((userCredential) => {
      localStorage.setItem('userCredential', JSON.stringify(userCredential));
   //   const user = userCredential.user
      this.router.navigate(['/dashboard']);
    }, (err) => {
      console.log(err)
    })
  }




}
