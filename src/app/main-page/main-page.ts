import { Component } from '@angular/core';

interface Post {
  name:string,
  img:string,
  likes:number,
  isLiked:boolean
}

@Component({
  selector: 'app-main-page',
  imports: [],
  templateUrl: './main-page.html',
  styleUrl: './main-page.scss',
}) 

export class MainPage {

  posts:Post[]=[
  { name:'Hans',
    img: '/assets/banana.jpg',
    likes:2,
    isLiked:false
  },
  { name:'Papa',
    img: '/assets/currant.jpg',
    likes:3,
    isLiked:false
  },
  { name:'Mama',
    img: '/assets/orange.jpg',
    likes:4,
    isLiked:false
  },
  ]

  liked(post:Post){
    if(post.isLiked){
      post.likes--
      post.isLiked=false;
    }
    else{
      post.likes++
      post.isLiked=true;
    }
  }
}


