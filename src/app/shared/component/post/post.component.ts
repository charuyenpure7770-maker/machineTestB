import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Ipost } from '../../model/post';
import { isPlatformServer } from '@angular/common';
import { UuidService } from '../../services/uuid.service';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {
  editId !:string
  isInEditMode: boolean =false
  @ViewChild('title')titleRef !: ElementRef
  @ViewChild('content')contentRef !: ElementRef
postArr :Ipost[]= [
  {
    id: 'P101',
    postTitle: 'Introduction to Angular',
    content: 'Angular is a TypeScript-based framework used to build dynamic web applications.'
  },
  {
    id: 'P102',
    postTitle: 'Introduction to JavaScript',
    content: 'JavaScript is a programming language used to create interactive web pages.'
  },
  {
    id: 'P103',
    postTitle: 'Learning Node.js',
    content: 'Node.js allows developers to execute JavaScript outside the browser.'
  },
  {
    id: 'P104',
    postTitle: 'Understanding MongoDB',
    content: 'MongoDB is a NoSQL database that stores data in document format.'
  },
  {
    id: 'P105',
    postTitle: 'Introduction to Express.js',
    content: 'Express.js is a Node.js framework used to develop REST APIs.'
  },
  {
    id: 'P106',
    postTitle: 'HTML and CSS Basics',
    content: 'HTML provides structure to web pages, while CSS is used for styling.'
  },
  {
    id: 'P107',
    postTitle: 'TypeScript Fundamentals',
    content: 'TypeScript is a superset of JavaScript that provides static typing.'
  },
  {
    id: 'P108',
    postTitle: 'REST API Development',
    content: 'REST APIs allow frontend and backend applications to communicate.'
  }
];
  constructor(private _uuid :UuidService,
     private _snackBar :SnackBarService
  ) { }

  ngOnInit(): void {
  }
onAddPost(){
let newObj:Ipost ={
  postTitle:this.titleRef.nativeElement.value,
  content:this.contentRef.nativeElement.value,
  id:this._uuid.getUuid()
}
this.postArr.unshift(newObj);
this.titleRef.nativeElement.value='';
this.contentRef.nativeElement.value='';
this._snackBar.snackBar('post is added successfully!!')
}
onEdit(post:Ipost){
 this.titleRef.nativeElement.value = post.postTitle,
 this.contentRef.nativeElement.value = post.content
 this.editId = post.id
 this.isInEditMode=true
}
onUpdate(){
  let updateObj :Ipost={
    postTitle:this.titleRef.nativeElement.value,
    content:this.contentRef.nativeElement.value,
    id:this.editId
  }
  let getIndex = this.postArr.findIndex(obj => obj.id === this.editId);
  this.postArr[getIndex] = updateObj;
  this.isInEditMode =false;
  this.titleRef.nativeElement.value='';
this.contentRef.nativeElement.value='';
this._snackBar.snackBar('post is updated successfully!!')

}
onRemove(id:string){
  let getConfirm = confirm('are you sure , you want to remove this post?');
  if(getConfirm){
    let getIndex = this.postArr.findIndex(obj=> obj.id === id);
    this.postArr.splice(getIndex,1);
this._snackBar.snackBar('post is removed successfully!!')

  }
}
}
