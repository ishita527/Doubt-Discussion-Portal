import { FirebaseService } from './../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import { ThrowStmt } from '@angular/compiler';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private fbs: FirebaseService ) {}

  ngOnInit(): void {
  }

  login(email: any, password: any){
    this.fbs.checkUser(email.value, password.value).then((res) => {
      console.log(res)
    }, (err) => {
      console.log(err)
    })
  }



}
