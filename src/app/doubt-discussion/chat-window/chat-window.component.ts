import { Title } from '@angular/platform-browser';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, Router } from '@angular/router';
import { FirebaseService } from './../../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import { ThrowStmt } from '@angular/compiler';
import { ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';

// import { AnyTxtRecord } from 'dns';

@Component({
  selector: 'app-chat-window',
  templateUrl: './chat-window.component.html',
  styleUrls: ['./chat-window.component.css']
})
export class ChatWindowComponent implements OnInit {

  constructor(private fbs: FirebaseService,
              private route: ActivatedRoute,
                private modalService: NgbModal, private router: Router) { }
  class_id: string | null = '';
  doubt_id: any;
  // doubt: any = {};
  userData: any;
  user_id: any;
  replies: any = [];
  parentMessage: any = {};
  reply: any = '';
  user_name: any = ''
  closeResult: any;
  doubt : any = {
    id: '',
    user_name: 'Anonymous',
    content: '',
    upvotes: [],
    title: [],
    time: '',
    replies: 0,
    closed: false,
    indentation_level: 0,
    uid: '',
    grandparent_id: '',
    parent_id: '',
  }


  ngOnInit(): void {
    this.class_id = this.route.snapshot.paramMap.get('class_id');
    this.userData = localStorage.getItem('userCredential')
    if(this.userData != null)
        this.user_id = JSON.parse(this.userData).user.uid
      this.fbs.getUserName(this.user_id).subscribe((res) => {
          let data: any = res.data();
          this.user_name = data?.displayName
      })

    this.route.queryParams.subscribe((res) => {
      this.doubt_id = res.doubt_id ? res.doubt_id : ''
      this.getDoubtById(this.doubt_id);
      this.getAllReplies();


        this.getAllReplies();
    })
    // this.doubt_id = this.route.snapshot.paramMap.get('doubt_id') ? this.route.snapshot.paramMap.get('doubt_id') : null;



  }


  sendReply(){
    this.fbs.getUserName(this.user_id).subscribe((res) => {
      let data: any = res.data();
      if(!data.displayName){
        Swal.fire('Please update your profile first through the icon on top right corner')
        return;
      }})

    if(this.reply == ''){
      Swal.fire('Blank reply');
      return;
    }
       var data = {
         class_id: this.class_id,
         content: this.reply,
         time: new Date(),
         indentation_level: this.parentMessage.indentation_level + 1,
         grandparent_id: this.parentMessage.grandparent_id ? this.parentMessage.grandparent_id : this.parentMessage.id,
         parent_id: this.parentMessage.id,
         uid: this.user_id,
         user_name: this.user_name,
         replies: 0
       }

       console.log(data);

       this.fbs.sendADoubt(data).then((res) => {
          Swal.fire('Replied successfully!')
          this.getAllReplies();
          this.fbs.updateReplyCount(this.parentMessage.id, this.parentMessage.replies)
       }, (err) => {
          console.log(err);
       })
  }


    getDoubtById(doubt_id: string){
      this.fbs.getDoubtById(doubt_id).subscribe((res) => {
          let data: any = res.data()
          //populating the fields
          this.doubt.content = data.content ? data.content : '',
          this.doubt.user_name = data.username ? data.username : 'Anonymous',
          this.doubt.upvotes = data.upvotes? data.upvotes : []
          this.doubt.title =  data.title? data.title: 'No title'
          this.doubt.time = data.time ? data.time: ''
          this.doubt.replies = data.replies? data.replies : 0
          this.doubt.closed = data.closed ? data.closed: true,
          this.doubt.indentation_level = data.indentation_level ? data.indentation_level : 0,
          this.doubt.uid =  data.uid ? data.uid : '',
          this.doubt.grandparent_id = data.grandparent_id ? data.grandparent_id : '',
          this.doubt.parent_id = data.parent_id ? data.parent_id : ''
          this.doubt.id = res.id;
          // console.log(this.doubt)
      })
    }

    getAllReplies(){
      this.fbs.getAllReplies(this.doubt_id).subscribe((res) => {
        this.replies = res.docs;
        console.log(res)
      })
    }

    getUserName(uid: any){
      if(uid ==  null){
        return 'Anonymous'
      }
      this.fbs.getUserName(uid).subscribe((res) => {
        let data: any = res.data();
        return data?.displayName ? data.displayName: 'Anonymous';
      })
    }


  changeTimeFormat(time: any){
    //console.log(time)
    return (new Date(time?.seconds * 1000)).toString().substring(4,15)
  }

  upvote(doubt: any, id: any){
    // console.log('upvote clicked')
    // console.log(doubt.upvotes.length)
   console.log(doubt)
   let l = doubt.upvotes?.length ?  doubt.upvotes?.length : 0;
   if(l == 0){
     doubt["upvotes"] = [];
   }
   let flag = true;
   for(let i = 0; i < l; i++){
     if(doubt.upvotes[i] == this.user_id){
          flag = false;
          break;
     }
   }

  //  console.log(flag)

   if(flag){
      doubt.upvotes.push(this.user_id)
      let data = {
        upvotes: doubt.upvotes,
      }
      // console.log(data);

    this.fbs.upvote(id, data).then((res) => {
      console.log(res);
      Swal.fire('Upvoted!');
    }, (err) => console.log(err))
   }

   else{
    //  this.showDanger(danger)
    Swal.fire('Already upvoted once!');
   }
  }

  open(content1:string) {
    this.parentMessage = this.doubt;
    this.modalService.open(content1, {ariaLabelledBy: 'reply-modal'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;}, (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      });
  }

  open1(content1: string, reply: any){
    this.parentMessage = reply.data();
    this.parentMessage["id"] = reply.id;
    this.modalService.open(content1, {ariaLabelledBy: 'reply-modal'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;}, (reason) => {
        this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
      });
  }


  private getDismissReason(reason: ModalDismissReasons): string {
		if (reason === ModalDismissReasons.ESC) {
			return 'by pressing ESC';
		} else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
			return 'by clicking on a backdrop';
		} else {
			return  `with: ${reason}`;
		}


	}

  seeReplies(id: string){
    this.router.navigate(["class/chat", this.class_id], {queryParams: {doubt_id: id}})
  }



}

