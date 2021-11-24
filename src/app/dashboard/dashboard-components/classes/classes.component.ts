import { FirebaseService } from './../../../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-classes',
  templateUrl: './classes.component.html',
  styleUrls: ['./classes.component.css']
})
export class ClassesComponent implements OnInit {

  classes: any = []

  constructor(private fbs: FirebaseService, private router: Router) { }

  ngOnInit(): void {
    // this.fbs.getAllClasses().then((res) => {
    //   this.classes = res.docs;
    //   console.log(this.classes)
    // }, (err) => {
    //   console.log(err);
    // })

    this.fbs.getAllClasses().subscribe((res) => {
      this.classes = res.docs;
      console.log(res.docs);
    }, (err) => console.log(err))
  }

  enter(class_id: any){
     this.router.navigate(["/class/doubts", class_id]);
  }

}
