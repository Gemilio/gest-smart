// import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { FormsModule } from '@angular/forms';
// import { RouterModule, Routes } from '@angular/router';

// import { AppComponent } from './app.component';
// import { Login } from './pages/login/login';
// import { Home } from './pages/home/home';
// import { PhoneInfo } from './pages/phone-info/phone-info';
// import { PhoneAdd } from './pages/phone-add/phone-add';
// import { PhoneEdit } from './pages/phone-edit/phone-edit';
// import { AuthGuard } from './guards/auth.guard';

// const routes: Routes = [
//   { path: '', component: Login },
//   { path: 'phone', component: Home, canActivate: [AuthGuard] },
//   { path: 'phone/info/:id', component: PhoneInfo, canActivate: [AuthGuard] },
//   { path: 'phone/add', component: PhoneAdd, canActivate: [AuthGuard] },
//   { path: 'phones/edit/:id', component: PhoneEdit, canActivate: [AuthGuard] }
// ];

// @NgModule({
//   imports: [
//     BrowserModule,
//     FormsModule,
//     RouterModule.forRoot(routes),

//     AppComponent,
//     Login,
//     Home,
//     PhoneInfo,
//     PhoneAdd,
//     PhoneEdit
//   ],
//   providers: [AuthGuard],
//   bootstrap: [AppComponent]
// })
// export class AppModule {}



