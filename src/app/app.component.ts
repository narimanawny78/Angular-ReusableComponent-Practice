import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CardComponent } from "./Shared/Components/card/card.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'reusableComponent';

  Users = [
    {
      id: 1,
      name: 'Mostafa',
      bio: 'Engineer',
      avatar: 'https://www.pexels.com/search/beautiful/'
    },
    {
      id: 2,
      name: 'Ahmed',
      bio: 'civil Engineer',
      avatar: 'https://www.istockphoto.com/photos/photo-image-art'
    }
  ];

  viewProfile(userId: number):void{
    console.log(userId);
  }
}
