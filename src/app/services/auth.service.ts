import { Injectable } from "@angular/core";
import {
    CanActivate,
    ActivatedRouteSnapshot,
    RouterStateSnapshot,
    UrlTree,
    Router,
} from "@angular/router";
import { Observable } from "rxjs";


@Injectable({
    providedIn: "root",
})
export class AuthService implements CanActivate {
  isAuthenticate: any;
    constructor( public router: Router) {}

    /**
     * Authguard to check the url with user authentications
     * @param state check state of user.
     * @param next  allow to url to execute.
     */

    canActivate(): boolean {
    if (localStorage.getItem("userCredential")) {
         this.isAuthenticate = true;
     }

     if(!this.isAuthenticate){
        console.log(this)
        this.router.navigate(['/login']);
        return false;
     }

    return true;
  }
  }
