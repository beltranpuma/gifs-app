import { Component, input } from '@angular/core';
import { Gif } from '../../interfaces/gif.interfaces';

@Component({
  selector: 'app-gifs-item',
  imports: [],
  templateUrl: './gifs-item.html',
  styleUrl: './gifs-item.css'
})
export class GifsItem {
  // @Input() imageUrl: string = "https://flowbite.s3.amazonaws.com/docs/gallery/square/image.jpg";
  imageUrl=input.required<string>();

}
