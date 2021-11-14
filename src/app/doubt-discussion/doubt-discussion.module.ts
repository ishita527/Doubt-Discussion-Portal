import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainViewComponent } from './main-view/main-view.component';
import { Routes, RouterModule } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    component: MainViewComponent
  }
];


@NgModule({
  declarations: [
    MainViewComponent
  ],
  imports: [
    CommonModule, RouterModule.forChild(routes)
  ]
})
export class DoubtDiscussionModule { }
