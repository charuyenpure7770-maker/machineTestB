import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import {Itodo  } from "../../model/todo";
import { UuidService } from '../../services/uuid.service';
import { SnackBarService } from '../../services/snack-bar.service';
@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {
isInEditMode :boolean = false;

@ViewChild('todoIterm') todoItermRef !: ElementRef<HTMLInputElement>
@ViewChild('isCompleted')  isCompletedRef!: ElementRef<HTMLSelectElement>
editId !:string
  todoArr:Itodo[] = [
  {
    id: '101',
    todoItem: 'Learn Angular Components',
    isCompleted: false
  },
  {
    id: '102',
    todoItem: 'Practice Angular Data Binding',
    isCompleted: true
  },
  {
    id: '103',
    todoItem: 'Create Todo CRUD Application',
    isCompleted: false
  },
  {
    id: '104',
    todoItem: 'Learn Angular Services',
    isCompleted: true
  },
  {
    id: '105',
    todoItem: 'Practice TypeScript',
    isCompleted: false
  },
  {
    id: '106',
    todoItem: 'Understand Input and Output',
    isCompleted: true
  },
  {
    id: '107',
    todoItem: 'Practice Node.js',
    isCompleted: false
  },
  {
    id: '108',
    todoItem: 'Revise JavaScript ES6',
    isCompleted: true
  },
  {
    id: '109',
    todoItem: 'Create Employee CRUD',
    isCompleted: false
  },
  {
    id: '110',
    todoItem: 'Prepare for Technical Interview',
    isCompleted: false
  }
];
  constructor(private _Uuid:UuidService,
               private _snackBar:SnackBarService
  ) { }

  ngOnInit(): void {
  }


onAddTodo(){
  let newTodo:Itodo ={
  todoItem:this.todoItermRef.nativeElement.value,
  isCompleted:this.isCompletedRef.nativeElement.value === "yes" ? true: false,
  id:this._Uuid.getUuid(),
  }
  this.todoArr.unshift(newTodo);
  this.todoItermRef.nativeElement.value = ''
  this.isCompletedRef.nativeElement.value = ''
  this._snackBar.snackBar('todo is Added successfully!!')
}

onEdit(todo:Itodo){
 this.todoItermRef.nativeElement.value = todo.todoItem;
 this.isCompletedRef.nativeElement.value = todo.isCompleted ? 'yes' :'no';
 this.isInEditMode = true;
this.editId = todo.id
}
onUpdateTodo(){
  let updateObj:Itodo ={
    todoItem: this.todoItermRef.nativeElement.value,
    isCompleted:this.isCompletedRef.nativeElement.value === 'yes' ? true:false,
    id:this.editId
  }
  let getIndex = this.todoArr.findIndex(obj=> obj.id === this.editId);
  this.todoArr[getIndex] = updateObj
  this.isInEditMode = false;
   this.todoItermRef.nativeElement.value = ''
  this.isCompletedRef.nativeElement.value = ''
  this.editId = ''
  this._snackBar.snackBar('todo is updated successfully!!')

}

onRermove(id:string){
 let getConfirm = confirm('are you sure , you want to remove this todo!!');
 if(getConfirm){
  let getIndex = this.todoArr.findIndex(Obj=> Obj.id === id);
  this.todoArr.splice(getIndex, 1)
  this._snackBar.snackBar('todo is removed successfully!!')

 }
}
onupdateCheckbox(todo:Itodo){
  todo.isCompleted = !todo.isCompleted
  this._snackBar.snackBar('checkbox is updated successfully!')
}
}
