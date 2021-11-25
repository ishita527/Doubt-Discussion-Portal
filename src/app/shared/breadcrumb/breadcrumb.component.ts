import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FirebaseService } from './../../services/firebase.service';
import { Component, Input, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, NavigationEnd, ActivatedRoute, Data } from '@angular/router';
import { filter, map, mergeMap } from 'rxjs/operators';
import { ModalDismissReasons } from '@ng-bootstrap/ng-bootstrap';
import { Observer } from 'rxjs';
import Swal from 'sweetalert2';




@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']

})
export class BreadcrumbComponent implements OnInit {
  pageInfo:Data=Object.create(null);
  show: boolean = false;
  role: number = 0;
  userData: any;
  user_id: string = '';
  closeResult: string='';
  class_picture_id = 1;
  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private titleService: Title,
    private fbs: FirebaseService,
    private modalService: NgbModal
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .pipe(map(() => this.activatedRoute))
      .pipe(
        map(route => {
          while (route.firstChild) {
            route = route.firstChild;
          }
          return route;
        })
      )
      .pipe(filter(route => route.outlet === 'primary'))
      .pipe(mergeMap(route => route.data))
      .subscribe((event:Data) => {

        this.titleService.setTitle(event['title']);
        this.pageInfo = event;
      });
  }
  ngOnInit() {

   this.userData = localStorage.getItem('userCredential')
   if(this.userData != null){
       this.user_id = JSON.parse(this.userData).user.uid
      //  this.fbs.getRole(this.user_id).subscribe((res) =>{
      //     //  let fields = res._document.data.value.mapValue.fields
      //     let fields = res.docs
      //     // if(fields != undefined)
      //           // this.role = fields;
      //  }, (err) => {
      //     console.log(err)
      //  })

      this.fbs.getRole(this.user_id).get().subscribe((res) => {
          let data: any = res.data()
          this.role = data?.role;
          console.log(this.role)
      })
   }
  }

  open1(content1:string) {
    this.modalService.open(content1, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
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

  createClassroom(classname: any){
      this.modalService.dismissAll();
       this.fbs.addClass(this.user_id, classname.value, this.class_picture_id).then((res) => {
         Swal.fire('Classroom created')
       }, (err) => {
         Swal.fire('Classroom cant be created!')
       })
  }

  selectClassPicture(id: number){
    this.class_picture_id = id;
  }
}
