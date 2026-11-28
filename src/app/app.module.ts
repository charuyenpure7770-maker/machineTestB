import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { StudentComponent } from './shared/component/student/student.component';
import { TodoComponent } from './shared/component/todo/todo.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { PostComponent } from './shared/component/post/post.component';
import { ProductComponent } from './shared/component/product/product.component';
import { MovieComponent } from './shared/component/movie/movie.component'

@NgModule({
  declarations: [
    AppComponent,
    StudentComponent,
    TodoComponent,
    PostComponent,
    ProductComponent,
    MovieComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
