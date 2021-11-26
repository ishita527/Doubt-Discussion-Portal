import { FaqComponent } from './faq/faq.component';
import { SignupComponent } from './signup/signup.component';
import { LoginComponent } from './login/login.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FullComponent } from './layouts/full/full.component';
import { AuthService } from './services/auth.service';

export const Approutes: Routes = [
  {
    path: '',
    component: FullComponent,
    children: [
      { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule),
        canActivate: [AuthService]
      },
      {
        path: 'component',
        loadChildren: () => import('./component/component.module').then(m => m.ComponentsModule),
        canActivate: [AuthService]
      },
      {
        path: 'class',
        loadChildren: () => import('./doubt-discussion/doubt-discussion.module').then(m => m.DoubtDiscussionModule),
        canActivate: [AuthService]
      }
    ]
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'signup',
    component: SignupComponent
  },

  {
    path: 'faq',
    component: FaqComponent
  },

  {
    path: '**',
    redirectTo: '/login'
  }
];
