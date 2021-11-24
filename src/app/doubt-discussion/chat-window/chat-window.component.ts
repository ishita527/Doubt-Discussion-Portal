import { ActivatedRoute } from '@angular/router';
import { FirebaseService } from './../../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import { ThrowStmt } from '@angular/compiler';
// import { AnyTxtRecord } from 'dns';

@Component({
  selector: 'app-chat-window',
  templateUrl: './chat-window.component.html',
  styleUrls: ['./chat-window.component.css']
})
export class ChatWindowComponent implements OnInit {

  constructor(private fbs: FirebaseService, private route: ActivatedRoute) { }
  class_id: string | null = '';
  doubt_id: any;
  doubt: any = {};
  userData: any;
  user_id: any;
  replies: any = [];
  ngOnInit(): void {
    this.class_id = this.route.snapshot.paramMap.get('class_id');
    this.doubt_id = this.route.snapshot.paramMap.get('doubt_id') ? this.route.snapshot.paramMap.get('doubt_id') : null;
    this.getDoubtById(this.doubt_id);
    this.userData = localStorage.getItem('userCredential')
    if(this.userData != null)
        this.user_id = JSON.parse(this.userData).user.uid
    this.getAllReplies();
  }


  reply(content: any, indentation_level: number){
       var data = {
         class_id: this.class_id,
         content: content.value,
         time: new Date(),
         indentation_level: indentation_level + 1,
         grandparent_id: this.doubt_id,
         uid: this.user_id
       }

       this.fbs.sendADoubt(data).then((res) => {
          console.log(res)
       }, (err) => {
          console.log(err);
       })
  }


    getDoubtById(doubt_id: string){
      this.fbs.getDoubtById(doubt_id).subscribe((res) => {
          this.doubt = res.data();
          console.log(this.doubt)
      })
    }

    getAllReplies(){
      this.fbs.getAllReplies(this.doubt_id, 1).subscribe((res) => {
        this.replies = res.docs
        console.log(res.docs)
      })
    }

}

