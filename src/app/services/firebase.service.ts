import { Injectable } from '@angular/core';
// import * as firebase from 'firebase';
import { firebaseConfig} from '../../environments/environment';
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, createUserWithEmailAndPassword,signInWithEmailAndPassword, getAdditionalUserInfo}  from "firebase/auth";

import { getFirestore, collection, getDocs, addDoc, query, where, setDoc, doc, getDoc} from 'firebase/firestore/lite';
// import { AnyTxtRecord } from 'dns';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  app: any;
  analytics: any;
  db: any;
  users: any;
  auth: any;

  constructor() {
    // Initialize Firebase
    this.app = initializeApp(firebaseConfig);
    this.analytics = getAnalytics(this.app);
    this.db = getFirestore(this.app);
    this.users = this.getCollection('users');
    this.auth = getAuth(this.app);
   }
   addUser(data: any){
    // return addDoc(this.users, data)
    return createUserWithEmailAndPassword(this.auth, data.email, data.password)
   }
   getCollection(table: any) {
    return collection(this.db, table);
   }

   login(email: any, password: any){
    return signInWithEmailAndPassword(this.auth, email, password)
   }

   addUserRole(uid: string, role: number){
     let data = {
       role: role
     }
     return setDoc(doc(this.db,"userRole", uid), data)
   }

   getRole(uid: string){
     return getDoc(doc(this.db, "userRole", uid))
   }

   addClass(uid: string, class_name: string){
     let data = {
       uid: uid,
       class_name: class_name
     }
     return addDoc(this.getCollection('classes'), data)
   }

   getAllClasses(){
     return getDocs(this.getCollection('classes'))
   }



  //  getUserUid(userCredential: any){
  //    return getAdditionalUserInfo(userCredential)
  //  }



}
