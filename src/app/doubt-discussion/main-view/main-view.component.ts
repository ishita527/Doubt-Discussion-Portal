import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { ActivatedRoute, Router } from '@angular/router';
import { FirebaseService } from './../../services/firebase.service';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';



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
  filter_by_time = true;
  filterText = 'Time'

  ngOnInit(): void {
    this.class_id = this.route.snapshot.paramMap.get('class_id');
    let userData = localStorage.getItem('userCredential')
    if(userData != null)
       this.uid = JSON.parse(userData).user.uid
    this.getAllDoubts();

  }

  getAllDoubts(){
     this.fbs.getAllDoubts(this.class_id).subscribe((res) => {
        this.doubts = res.docs
     }, (err) => {
       console.log(err);
     })
  }

  changeTimeFormat(time: any){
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

  filter(){
    if(this.filter_by_time){
        this.doubts.sort((a : any, b: any) => {
         return (b.data().upvotes?.length || 0)  - (a.data().upvotes?.length || 0);
        })

        // console.log(this.doubts.data())
        this.filter_by_time = false;
        this.filterText = 'Upvotes'
        // Swal.fire('Doubts filtered with count of upvotes in descending order')
    }

    else{
      this.getAllDoubts();
      this.filter_by_time = true;
      this.filterText = 'Time';
      // Swal.fire('Doubts filtered with time ')
    }
}
}
