import { Injectable } from '@angular/core';
import {MatSnackBar} from '@angular/material/snack-bar'
@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(private uuid :MatSnackBar) { }
  snackBar(msg:string):void{
     this.uuid.open(msg, 'close',{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:2500
     })
  }
}
