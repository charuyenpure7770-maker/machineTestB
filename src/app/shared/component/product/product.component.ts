import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Iproduct } from '../../model/product';
import { MatButtonModule } from '@angular/material/button';
import { UuidService } from '../../services/uuid.service';
import { privateDecrypt } from 'crypto';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
  // imports: [MatButtonModule]
})
export class ProductComponent implements OnInit {
  editId !:string
  isInEditMode:boolean = false
  @ViewChild('title')titleRef !:ElementRef
  @ViewChild('content')contentRef !:ElementRef
  @ViewChild('image')imageRef !:ElementRef
  @ViewChild('price')priceRef !:ElementRef
  @ViewChild('status')statusRef !:ElementRef
productArr:Iproduct[] = [
  {
    productName: 'iPhone 15',
    url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
    content: 'Apple iPhone with advanced camera and 128GB storage.',
    price: 65000,
    status: 'Available',
    id:"1"
  },
  {
    productName: 'Samsung Galaxy',
    url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    content: 'Samsung smartphone with AMOLED display.',
    price: 45000,
    status: 'Available',
    id:"2"
  },
  {
    productName: 'HP Laptop',
    url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    content: 'HP laptop with Intel Core i5 processor.',
    price: 58000,
    status: 'pending',
    id:"3"
  },
  {
    productName: 'Headphones',
    url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    content: 'Wireless headphones with high-quality sound.',
    price: 2500,
    status: 'Available',
    id:"4"
  },
  {
    productName: 'Smart Watch',
    url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    content: 'Smartwatch with fitness tracking features.',
    price: 5000,
    status: 'Out of Stock',
    id:"5"
  },
  {
    productName: 'Camera',
    url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    content: 'Digital camera with high-resolution photography.',
    price: 35000,
    status: 'Available',
    id:"6"
  }
];
  constructor(private _uuid:UuidService,
              private _snackBar:SnackBarService
  ) { }

  ngOnInit(): void {
  }
onAddProduct(){
  let newObj :Iproduct ={
   productName:this.titleRef.nativeElement.value,
   content:this.contentRef.nativeElement.value,
   url:this.imageRef.nativeElement.value,
   price:this.priceRef.nativeElement.value,
   status:this.statusRef.nativeElement.value,
   id:this._uuid.getUuid()

  }
  this.productArr.unshift(newObj);
  this.titleRef.nativeElement.value ='';
  this.contentRef.nativeElement.value ='';
  this.imageRef.nativeElement.value ='';
  this.priceRef.nativeElement.value ='';
  this.statusRef.nativeElement.value ='';
  this._snackBar.snackBar('product is added successfully!!')
}
onEdit(product:Iproduct){
this.titleRef.nativeElement.value = product.productName;
this.contentRef.nativeElement.value = product.content;
this.imageRef.nativeElement.value = product.url;
this.priceRef.nativeElement.value = product.price;
this.statusRef.nativeElement.value = product.status;

this.editId = product.id
this.isInEditMode =true
}
onUodate(){
  let updated_Obj :Iproduct ={
    productName:this.titleRef.nativeElement.value,
   content:this.contentRef.nativeElement.value,
   url:this.imageRef.nativeElement.value,
   price:this.priceRef.nativeElement.value,
   status:this.statusRef.nativeElement.value,
   id:this.editId
  }
  let getIndex = this.productArr.findIndex(obj=> obj.id === this.editId);
  this.productArr[getIndex] = updated_Obj
  this.isInEditMode = false;
  this.editId = ''
  this.titleRef.nativeElement.value ='';
  this.contentRef.nativeElement.value ='';
  this.imageRef.nativeElement.value ='';
  this.priceRef.nativeElement.value ='';
  this.statusRef.nativeElement.value ='';
  this._snackBar.snackBar('product is updated successfully!!')

}
onRemove(id:string){
let getConfirm = confirm('are you sure you want to remove this product!!');
if(getConfirm){
let getIndex = this.productArr.findIndex(obj=> obj.id === id);
this.productArr.splice(getIndex, 1);
  this._snackBar.snackBar('product is removed successfully!!')
}
}
}
