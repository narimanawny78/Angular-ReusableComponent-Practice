import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css'
})
export class CardComponent {
@Input() user:any;
@Output() profileClick = new EventEmitter<number>(); //User ID

onCardClick():void{
  this.profileClick.emit(this.user.id);
}
}
