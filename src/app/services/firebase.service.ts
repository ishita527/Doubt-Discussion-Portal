import { Injectable } from '@angular/core';
// import * as firebase from 'firebase';
import { firebaseConfig} from '../../environments/environment';
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore, collection, getDocs, addDoc, query, where } from 'firebase/firestore/lite';
// import { AnyTxtRecord } from 'dns';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  app: any;
  analytics: any;
  db: any;
  users: any;

  constructor() {
    // Initialize Firebase
    this.app = initializeApp(firebaseConfig);
    this.analytics = getAnalytics(this.app);
    this.db = getFirestore(this.app);
    this.users = this.getCollection('users');
   }
   addUser(data: any){
    return addDoc(this.users, data)
   }
   getCollection(table: any) {
    return collection(this.db, table);
   }

   checkUser(email: any, password: any){
      return getDocs(query(this.users, where('email', '==', email), where('password', '==', password)))
   }


}
