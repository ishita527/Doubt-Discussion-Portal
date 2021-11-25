import { Title } from '@angular/platform-browser';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
import { FirebaseService } from './../../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import { ThrowStmt } from '@angular/compiler';
import { ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { ToastService } from 'src/app/services/toast.service';
// import { AnyTxtRecord } from 'dns';

@Component({
  selector: 'app-chat-window',
  templateUrl: './chat-window.component.html',
  styleUrls: ['./chat-window.component.css']
})
export class ChatWindowComponent implements OnInit {

  constructor(private fbs: FirebaseService,
              private route: ActivatedRoute,
                private modalService: NgbModal,
                 private toastService: ToastService) { }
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
  indentation_level: any;
  doubt : any = {
    id: '',
    user_name: 'Anonymous',
    content: '',
    upvotes: [],
    title: [],
    time: '',
    replies: 0
  }


  ngOnInit(): void {
    this.class_id = this.route.snapshot.paramMap.get('class_id');
    this.doubt_id = this.route.snapshot.paramMap.get('doubt_id') ? this.route.snapshot.paramMap.get('doubt_id') : null;
    this.indentation_level = this.route.snapshot.paramMap.get('indetation_level');

    this.getDoubtById(this.doubt_id);
    this.getAllReplies();
    this.userData = localStorage.getItem('userCredential')
    if(this.userData != null)
        this.user_id = JSON.parse(this.userData).user.uid
    this.fbs.getUserName(this.user_id).subscribe((res) => {
      let data: any = res.data();
      this.user_name = data.displayName
    })
    this.getAllReplies();
  }


  sendReply(){
       var data = {
         class_id: this.class_id,
         content: this.reply,
         time: new Date(),
         indentation_level: this.parentMessage.data().indentation_level + 1,
         grandparent_id: this.parentMessage.data().grandparent_id ? this.parentMessage.data().grandparent_id : this.parentMessage.id,
         parent_id: this.parentMessage.id,
         uid: this.user_id,
         user_name: this.user_name,
         replies: 0
       }

       this.fbs.sendADoubt(data).then((res) => {
          this.fbs.updateReplyCount(this.parentMessage.id, this.parentMessage.data().replies)
       }, (err) => {
          console.log(err);
       })
  }


    getDoubtById(doubt_id: string){
      this.fbs.getDoubtById(doubt_id).subscribe((res) => {
          let data:any = res.data()
          this.doubt.id = res.id
          this.doubt.user_name = data.user_name ? data.user_name : 'Anonymous'
          this.doubt.content = data.content
          this.doubt.title =  data.title
          this.doubt.upvotes = data.upvotes
          this.doubt.replies = data.replies
          this.doubt.time = data.time
          // console.log(this.doubt)
      })
    }

    getAllReplies(){
      this.fbs.getAllReplies(this.doubt_id, this.indentation_level + 1).subscribe((res) => {
        this.replies = res.docs
        console.log(res.docs)
      })
    }

    getUserName(uid: any){
      if(uid ==  null){
        return 'Anonymous'
      }
      this.fbs.getUserName(uid).subscribe((res) => {
        let data: any = res.data();
        return data.displayName ? data.displayName: 'Anonymous';
      })
    }


  changeTimeFormat(time: any){
    //console.log(time)
    return (new Date(time?.seconds * 1000)).toString().substring(4,15)
  }

  upvote(doubt: any){
    console.log('upvote clicked')
    // console.log(doubt.upvotes.length)
   let l = doubt.upvotes.length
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

    this.fbs.upvote(this.doubt.id, data).then((res) => {
      console.log(res);
      this.showSuccess('Upvoted!')
    }, (err) => console.log(err))
   }

   else{
    //  this.showDanger(danger)
    console.log('Already upvoted')
   }
  }

  open(content1:string) {
    this.parentMessage = this.doubt;
    this.modalService.open(content1, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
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

  get doubtUpvotes(){
    if(this.doubt){
      if(this.doubt.data()){
        return this.doubt.data().upvotes?.length ? this.doubt.data().upvotes.length : 0;
    }}

    else {
      return 0;
    }
  }


  showSuccess(msg: string) {
    this.toastService.show(msg, { classname: 'bg-success text-light', delay: 10000 });
   }


   showDanger(dangerTpl:string) {
    this.toastService.show(dangerTpl, { classname: 'bg-danger text-light', delay: 15000 });
  }

}

