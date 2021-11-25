import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainViewComponent } from './main-view/main-view.component';
import { Routes, RouterModule } from '@angular/router';
import { ChatWindowComponent } from './chat-window/chat-window.component';
import { PostADoubtComponent } from './post-a-doubt/post-a-doubt.component';
import { FormsModule } from '@angular/forms';


const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'chat/:class_id/:doubt_id/:indentation_level',
        component: ChatWindowComponent,
      },

      {
        path: 'doubts/:class_id',
        component: MainViewComponent
      },
      {
        path: 'post-a-doubt/:class_id',
        component: PostADoubtComponent
      }
    ]

  }
];


@NgModule({
  declarations: [
    MainViewComponent,
    ChatWindowComponent,
    PostADoubtComponent,

  ],
  imports: [
    CommonModule, RouterModule.forChild(routes), FormsModule
  ]
})
export class DoubtDiscussionModule { }
