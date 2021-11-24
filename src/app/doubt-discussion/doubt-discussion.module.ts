import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainViewComponent } from './main-view/main-view.component';
import { Routes, RouterModule } from '@angular/router';
import { ChatWindowComponent } from './chat-window/chat-window.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'chat/:class_id/:doubt_id',
        component: ChatWindowComponent,
      },

      {
        path: 'doubts/:class_id',
        component: MainViewComponent
      }
    ]

  }
];


@NgModule({
  declarations: [
    MainViewComponent,
    ChatWindowComponent
  ],
  imports: [
    CommonModule, RouterModule.forChild(routes)
  ]
})
export class DoubtDiscussionModule { }
