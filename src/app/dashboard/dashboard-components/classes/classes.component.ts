import { FirebaseService } from './../../../services/firebase.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-classes',
  templateUrl: './classes.component.html',
  styleUrls: ['./classes.component.css']
})
export class ClassesComponent implements OnInit {

  classes: any = []

  constructor(private fbs: FirebaseService) { }

  ngOnInit(): void {
    this.fbs.getAllClasses().then((res) => {
      this.classes = res.docs;
    }, (err) => {
      console.log(err);
    })
  }

}
