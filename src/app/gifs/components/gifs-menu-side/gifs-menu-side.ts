import { Component } from '@angular/core';
import { GifsMenuSideHeader } from "../gifs-menu-side-header/gifs-menu-side-header";
import { GifsMenuSideOptions } from "../gifs-menu-side-options/gifs-menu-side-options";

@Component({
  selector: 'app-gifs-menu-side',
  imports: [GifsMenuSideHeader, GifsMenuSideOptions],
  templateUrl: './gifs-menu-side.html',
  styleUrl: './gifs-menu-side.css'
})
export class GifsMenuSide {

}
