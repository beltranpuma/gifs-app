import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-gifs-menu-side-header',
  imports: [],
  templateUrl: './gifs-menu-side-header.html',
  styleUrl: './gifs-menu-side-header.css'
})
export class GifsMenuSideHeader {
  envs=environment;

}
