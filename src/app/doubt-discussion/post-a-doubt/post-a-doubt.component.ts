import { ActivatedRoute } from '@angular/router';
import { FirebaseService } from './../../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-post-a-doubt',
  templateUrl: './post-a-doubt.component.html',
  styleUrls: ['./post-a-doubt.component.css']
})
export class PostADoubtComponent implements OnInit {

  fullName: any = '';
  title: any = '';
  details: any = '';
  user_id: any = '';
  class_id: any = '';
  class_name: any = ''


  constructor(private fbs: FirebaseService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.class_id = this.route.snapshot.paramMap.get('class_id')
    let userData = localStorage.getItem('userCredential')
    if(userData != null){
        this.user_id = JSON.parse(userData).user.uid
    }
    this.fbs.getUserName(this.user_id).subscribe((res) => {
      let data: any = res.data();
      this.fullName = data.displayName;
      console.log(this.fullName);
    }, (err) => {
      console.log(err)
      this.fullName = ''
    })

    this.fbs.getClassName(this.class_id).subscribe((res) => {
      let data: any = res.data();
      this.class_name = data.class_name;

    })
  }

  post(){
    if(this.title == '' || this.details == '' ){
      return;
    }
    var data = {
      class_id: this.class_id,
      title: this.title,
      content: this.details,
      time: new Date(),
      closed: false,
      indentation_level: 0,
      uid: this.user_id,
      user_name: this.fullName
    }
    this.fbs.sendADoubt(data).then((res) => {
       Swal.fire('Doubt Posted');
    }, (err) => {
        Swal.fire('Couldnt post a doubt')
    })
  }

}
