import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istudent } from '../../model/student';
import { SnackBarService } from '../../services/snack-bar.service';
import { UuidService } from '../../services/uuid.service';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {
  isInEditMode:boolean = false
  editId !: string
  @ViewChild('fname') fnameRef !: ElementRef
  @ViewChild('lname') lnamerRef !: ElementRef
  @ViewChild('email') emailRef !: ElementRef
  @ViewChild('contact') contactRef !: ElementRef
  @ViewChild('isActive') isActiveRef !: ElementRef
studentArr :Istudent[]= [
  {
    id: "101",
    fname: "Rahul",
    lname: "Sharma",
    email: "rahul@gmail.com",
    contact: 9876543210,
    isActive: true
  },
  {
    id: "102",
    fname: "Priya",
    lname: "Patil",
    email: "priya@gmail.com",
    contact: 9876543211,
    isActive: false
  },
  {
    id: "103",
    fname: "Amit",
    lname: "Verma",
    email: "amit@gmail.com",
    contact: 9876543212,
    isActive: true
  },
  {
    id: "104",
    fname: "Sneha",
    lname: "Deshmukh",
    email: "sneha@gmail.com",
    contact: 9876543213,
    isActive: true
  },
  {
    id: "105",
    fname: "Rohit",
    lname: "Jadhav",
    email: "rohit@gmail.com",
    contact: 9876543214,
    isActive: false
  },
  {
    id: "106",
    fname: "Pooja",
    lname: "Kulkarni",
    email: "pooja@gmail.com",
    contact: 9876543215,
    isActive: true
  },
  {
    id: "107",
    fname: "Karan",
    lname: "More",
    email: "karan@gmail.com",
    contact: 9876543216,
    isActive: false
  },
  {
    id: "108",
    fname: "Neha",
    lname: "Pawar",
    email: "neha@gmail.com",
    contact: 9876543217,
    isActive: true
  }
];
  constructor(private _snackBar:SnackBarService,
              private _uuid :UuidService
  ) { }

  ngOnInit(): void {
  }
onUpdateCheckbox(student:Istudent){
student.isActive = !student.isActive
this._snackBar.snackBar('checkbox is updated successfully!!')
}

onAddStudent(){
  let newStd :Istudent ={
  fname:this.fnameRef.nativeElement.value,
  lname:this.lnamerRef.nativeElement.value,
  email:this.emailRef.nativeElement.value,
  contact:this.contactRef.nativeElement.value,
  isActive:this.isActiveRef.nativeElement.value=== "yes" ? true :false,
  id:this._uuid.getUuid()
  }
  this.studentArr.unshift(newStd);
  this.fnameRef.nativeElement.value = ''
  this.lnamerRef.nativeElement.value = ''
  this.emailRef.nativeElement.value = ''
  this.contactRef.nativeElement.value = ''
  this.isActiveRef.nativeElement.value = ''
  this._snackBar.snackBar('student is added successfully!!')
}

onEdit(student:Istudent){
this.fnameRef.nativeElement.value = student.fname,
this.lnamerRef.nativeElement.value = student.lname,
this.emailRef.nativeElement.value = student.email,
this.contactRef.nativeElement.value = student.contact,
this.isActiveRef.nativeElement.value = student.isActive ? "yes" :'no',
 this.editId = student.id
 this.isInEditMode = true
}

onUpdate(){
  let updateObj:Istudent = {
  fname:this.fnameRef.nativeElement.value,
  lname:this.lnamerRef.nativeElement.value,
  email:this.emailRef.nativeElement.value,
  contact:this.contactRef.nativeElement.value,
  isActive:this.isActiveRef.nativeElement.value=== "yes" ? true :false,
  id:this.editId
  }
let getIndex = this.studentArr.findIndex(obj=> obj.id === this.editId);
this.studentArr[getIndex]= updateObj
 this.fnameRef.nativeElement.value = ''
  this.lnamerRef.nativeElement.value = ''
  this.emailRef.nativeElement.value = ''
  this.contactRef.nativeElement.value = ''
  this.isActiveRef.nativeElement.value = ''
  this.isInEditMode = false
  this.editId = ''
  this._snackBar.snackBar('student is updated successfully');
}

onRemove(id:string){
let getConfirm = confirm('are you sure, you want to remove this student');
if(getConfirm){
  let getIndex = this.studentArr.findIndex(obj=> obj.id === id);
  this.studentArr.splice(getIndex,1)
  this._snackBar.snackBar('student is removed successfully')
}
}
}
