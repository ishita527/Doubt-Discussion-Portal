import { Injectable } from '@angular/core';
// import * as firebase from 'firebase';
import { firebaseConfig} from '../../environments/environment';
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { AngularFireAuth } from '@angular/fire/compat/auth';
// import {getAuth, createUserWithEmailAndPassword,signInWithEmailAndPassword, getAdditionalUserInfo, signOut}  from "firebase/auth";

// import { getFirestore, collection, getDocs, addDoc, query, where, setDoc, doc, getDoc, orderBy} from 'firebase/firestore/lite';
// import { AnyTxtRecord } from 'dns';

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  app: any;
  analytics: any;
  db: any;
  users: any;
  // auth: any;

  constructor(private firestore: AngularFirestore, private auth: AngularFireAuth) {
    // Initialize Firebase
    // this.app = initializeApp(firebaseConfig);
    // this.analytics = getAnalytics(this.app);
    // this.db = getFirestore(this.app);
    // this.users = this.getCollection('users');
    // this.auth = getAuth(this.app);
   }
   addUser(data: any){
     return this.auth.createUserWithEmailAndPassword(data.email, data.password)
    // return createUserWithEmailAndPassword(this.auth, data.email, data.password)
   }
  //  getCollection(table: any) {
  //   return collection(this.db, table);
  //  }

   login(email: any, password: any){
     return this.auth.signInWithEmailAndPassword(email, password)
    // return signInWithEmailAndPassword(this.auth, email, password)
   }

   addUserRole(uid: string, role: number){
     let data = {
       role: role
     }
    //  return setDoc(doc(this.db,"userRole", uid), data)
    return this.firestore.collection('userRole').doc(uid).set(data)
   }

   getRole(uid: string){
    //  return getDoc(doc(this.db, "userRole", uid))
    return this.firestore.collection('userRole').doc(uid)
   }

   addClass(uid: string, class_name: string, class_picture_id: number){
     let data = {
       uid: uid,
       class_name: class_name,
       class_picture_id: class_picture_id
     }
    //  return addDoc(this.getCollection('classes'), data)
      return this.firestore.collection('classes').add(data)
   }

   getAllClasses(){
    // return getDocs(this.getCollection('classes'))
    return this.firestore.collection('classes').get()

   }

   signout(){
    // return signOut(this.auth);
    return this.auth.signOut();
   }

   sendADoubt(data: any){
   //   return addDoc(this.getCollection('doubts'), data)
   return this.firestore.collection('doubts').add(data);
   }

   getAllDoubts(class_id: string | null){
    //  return getDocs(query(this.getCollection('doubts'),
    //                         where('indentation_level', '==', 0),
    //                            where('class_id', '==', class_id),
    //                               orderBy('time', 'desc')))
    return this.firestore.collection('doubts', ref =>
      ref.where('indentation_level', '==', 0).where('class_id', '==', class_id).orderBy('time', 'desc')
    ).get()
   }

   getAllReplies(parent_id: string){
       return this.firestore.collection('doubts', ref => ref.where('parent_id', '==', parent_id).orderBy('time', 'desc')).get();
   }

   getUserName(uid: string){
      return this.firestore.collection('userRole').doc(uid).get();
   }


    updateProfile(displayName: string, uid: string){
        this.auth.currentUser.then(res => {
        res?.updateProfile({
          displayName: displayName,
        })}).then(() => console.log('successfully updated'), () => {
          console.log('updation failed')
        })

        let data = {
          displayName: displayName
        }

        this.firestore.collection('userRole').doc(uid).update(data).then((res) => {
          console.log('success')
        }, (err) => console.log(err))

    }

    getDoubtById(doubt_id: string){
      return this.firestore.collection('doubts').doc(doubt_id).get();
    }

    getClassName(class_id: any){
      return this.firestore.collection('classes').doc(class_id).get();
    }

   upvote(doubt_id: any, data: any){
     return this.firestore.collection('doubts').doc(doubt_id).update(data)
   }

   updateReplyCount(doubt_id: any, replies: number){
     let data = {
       replies: replies + 1
     }
     return this.firestore.collection('doubts').doc(doubt_id).update(data)
   }

   filterDoubtsByUpvotes(class_id: any){
    return this.firestore.collection('doubts', ref =>
    ref.where('indentation_level', '==', 0).where('class_id', '==', class_id).orderBy('upvotes.length', 'desc')
  ).get()
   }
  }

