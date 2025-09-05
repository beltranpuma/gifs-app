import { Component, input } from '@angular/core';
import { GifsItem } from "../gifs-item/gifs-item";
import { Gif } from '../../interfaces/gif.interfaces';

@Component({
  selector: 'app-gifs-list',
  imports: [GifsItem],
  templateUrl: './gifs-list.html',
  styleUrl: './gifs-list.css'
})
export class GifsList {
  images=input.required<Gif[]>();

}
