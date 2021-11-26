import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { ActivatedRoute, Router } from '@angular/router';
import { FirebaseService } from './../../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import { Timestamp } from 'rxjs-compat';
import Swal from 'sweetalert2';
// import { AnyTxtRecord } from 'dns';

@Component({
  selector: 'app-main-view',
  templateUrl: './main-view.component.html',
  styleUrls: ['./main-view.component.css']
})
export class MainViewComponent implements OnInit {

  constructor(private fbs: FirebaseService, private route: ActivatedRoute, private router: Router) { }
  class_id: string | null = '';
  doubts: any = []
  uid: any = '';

  ngOnInit(): void {
    this.class_id = this.route.snapshot.paramMap.get('class_id');
    let userData = localStorage.getItem('userCredential')
    if(userData != null)
       this.uid = JSON.parse(userData).user.uid
    this.getAllDoubts();

  }

  send(content: any){

    var data = {
      class_id: this.class_id,
      content: content.value,
      time: new Date(),
      closed: false,
      indentation_level: 0,
      uid: this.uid,
    }
    this.fbs.sendADoubt(data).then((res) => {
       console.log(res)
    }, (err) => {
      console.log(err)
    })

  }

  reply(content: any, grandparent_id: string, indentation_level: number){
       var data = {
         class_id: this.class_id,
         content: content.value,
         time: new Date(),
         indentation_level: indentation_level + 1,
         grandparent_id: grandparent_id
       }

       this.fbs.sendADoubt(data).then((res) => {
          console.log(res)
       }, (err) => {
          console.log(err);
       })
  }


  getAllDoubts(){
     this.fbs.getAllDoubts(this.class_id).subscribe((res) => {
        this.doubts = res.docs
        console.log(res.docs)
     }, (err) => {
       console.log(err);
     })
  }

  changeTimeFormat(time: any){
    //console.log(time)
    return (new Date(time.seconds * 1000)).toString().substring(4,15)
  }

  view(doubt_id: string){
    console.log(doubt_id)
    this.router.navigate(["/class/chat", this.class_id], {queryParams: {doubt_id: doubt_id}})
  }

  post(){
    this.fbs.getUserName(this.uid).subscribe((res) => {
      let data: any = res.data();
      if(!data.displayName){
        Swal.fire('Please update your profile first through the icon on top right corner')
        return;
      }

      else{
        this.router.navigate(["/class/post-a-doubt", this.class_id])
      }
    })

  }
}
