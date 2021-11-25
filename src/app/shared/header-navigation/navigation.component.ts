import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router } from '@angular/router';
import { FirebaseService } from './../../services/firebase.service';
import { firebaseConfig } from './../../../environments/environment';
import { Component, EventEmitter, Output } from '@angular/core';
import { ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { ThrowStmt } from '@angular/compiler';
import Swal from 'sweetalert2';
//declare var $: any;

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html'
})
export class NavigationComponent {
  @Output()
  toggleSidebar = new EventEmitter<void>();
  closeResult: string='';
  public showSearch = false;
  user_id: string = '';
  fullName: string = ''

  constructor(private fbs: FirebaseService, private router: Router, private modalService: NgbModal) {}
  ngOnInit(){
    let userData = localStorage.getItem('userCredential')
    if(userData != null){
        this.user_id = JSON.parse(userData).user.uid
    }

    this.fbs.getUserName(this.user_id).subscribe((res) => {
      let data: any = res.data();
      this.fullName = data?.displayName ? data.displayName : '' ;
      console.log(this.fullName)
    }, (err) => {
      console.log(err)
      this.fullName = ''
    })


  }
  logout(){
    this.fbs.signout().then(() => {
      localStorage.clear()
      this.router.navigate(["/login"])
    }, () => {
      console.log('Cant sign out!');
    })
  }

  updateProfile(){
   this.fbs.updateProfile(this.fullName, this.user_id)
  }

  open(myProfile: any){
    this.modalService.open(myProfile, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }

    getDismissReason(reason: ModalDismissReasons): string {
      if (reason === ModalDismissReasons.ESC) {
        return 'by pressing ESC';
      } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
        return 'by clicking on a backdrop';
      } else {
        return  `with: ${reason}`;
      }
    }

}
