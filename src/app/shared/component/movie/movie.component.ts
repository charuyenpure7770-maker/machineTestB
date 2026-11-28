import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Imovie } from '../../model/movie';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { UuidService } from '../../services/uuid.service';
import { throws } from 'assert';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss'],
  // imports: [BrowserAnimationsModule]
})
export class MovieComponent implements OnInit {
  editId !:string
  isInEditMode :boolean = false
  @ViewChild('movieName') movieNameRef !: ElementRef
  @ViewChild('url') urlRef !: ElementRef
  @ViewChild('genre') genreRef !: ElementRef
  @ViewChild('description') descriptionRef !: ElementRef
  @ViewChild('rating') ratingRef !: ElementRef
movieArr :Imovie[] = [
  {
    id: 'M101',
    movieName: 'Avatar',
    imageUrl: 'https://image.tmdb.org/t/p/w500/6EiRUJpuoeQPghrs3YNktfnqOVh.jpg',
    rating: 8,
    description: 'A marine travels to Pandora and becomes part of an alien world.',
    genre: 'Sci-Fi'
  },
  {
    id: 'M102',
    movieName: 'Avengers Endgame',
    imageUrl: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    rating: 8,
    description: 'The Avengers unite to defeat Thanos and restore the universe.',
    genre: 'Action'
  },
  {
    id: 'M103',
    movieName: 'Interstellar',
    imageUrl: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    rating: 8,
    description: 'A group of astronauts travels through a wormhole to find a new home for humanity.',
    genre: 'Sci-Fi'
  },
  {
    id: 'M104',
    movieName: 'Titanic',
    imageUrl: 'https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg',
    rating: 7,
    description: 'A young couple falls in love aboard the famous Titanic ship.',
    genre: 'Romance'
  },
  {
    id: 'M105',
    movieName: 'Joker',
    imageUrl: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
    rating: 8,
    description: 'A struggling comedian slowly transforms into the criminal Joker.',
    genre: 'Drama'
  },
  {
    id: 'M106',
    movieName: 'Spider-Man No Way Home',
    imageUrl: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    rating: 8,
    description: 'Peter Parker faces unexpected challenges when the multiverse opens.',
    genre: 'Action'
  },
  {
    id: 'M107',
    movieName: 'The Lion King',
    imageUrl: 'https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg',
    rating: 8,
    description: 'Simba learns to accept his responsibilities and become the king.',
    genre: 'Animation'
  },
  {
    id: 'M108',
    movieName: 'Frozen',
    imageUrl: 'https://image.tmdb.org/t/p/w500/mbYQLLluS651W89jO7MOZcLSCUw.jpg',
    rating: 4,
    description: 'Two sisters discover the power of love while facing magical winter challenges.',
    genre: 'Animation'
  }
];
  constructor(private _uuid:UuidService,
             private _snackBar:SnackBarService
  ) { }

  ngOnInit(): void {
  }
onAddMovie(){
  let newMovie:Imovie = {
    movieName:this.movieNameRef.nativeElement.value,
    imageUrl:this.urlRef.nativeElement.value,
    description:this.descriptionRef.nativeElement.value,
    genre:this.genreRef.nativeElement.value,
    rating:this.ratingRef.nativeElement.value,
    id:this._uuid.getUuid()

  }
  this.movieArr.unshift(newMovie);
  this.movieNameRef.nativeElement.value = '';
  this.urlRef.nativeElement.value = '';
  this.descriptionRef.nativeElement.value = '';
  this.ratingRef.nativeElement.value = '';
  this.genreRef.nativeElement.value = '';
  this._snackBar.snackBar('movie is Added successfully!!')
}
onEdit(movie:Imovie){
this.movieNameRef.nativeElement.value = movie.movieName;
this.urlRef.nativeElement.value = movie.imageUrl;
this.descriptionRef.nativeElement.value = movie.description;
this.ratingRef.nativeElement.value = movie.rating;
this.genreRef.nativeElement.value = movie.genre;
this.editId = movie.id
this.isInEditMode = true
}
onUpdate(){
  let updateObj:Imovie = {
movieName:this.movieNameRef.nativeElement.value,
    imageUrl:this.urlRef.nativeElement.value,
    description:this.descriptionRef.nativeElement.value,
    genre:this.genreRef.nativeElement.value,
    rating:this.ratingRef.nativeElement.value,
    id:this.editId
  }
  let getIndex = this.movieArr.findIndex(obj=> obj.id === this.editId);
  this.movieArr[getIndex] = updateObj;
  this.isInEditMode = false

  this.movieNameRef.nativeElement.value = '';
  this.urlRef.nativeElement.value = '';
  this.descriptionRef.nativeElement.value = '';
  this.ratingRef.nativeElement.value = '';
  this.genreRef.nativeElement.value = '';
  this._snackBar.snackBar('movie is updated successfully!!')

}
onRemove(id:string){
 let getConfirm = confirm('are you sure you want to remoe this movie');
 if(getConfirm){
  let getIndex = this.movieArr.findIndex(obj=> obj.id === id);
  this.movieArr.splice(getIndex,1);
  this._snackBar.snackBar('movie is removed successfully!!')
 }
}
}
