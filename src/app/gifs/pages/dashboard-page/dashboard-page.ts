import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { GifsMenuSide } from "../../components/gifs-menu-side/gifs-menu-side";

@Component({
  selector: 'app-dashboard-page',
  imports: [RouterOutlet,  GifsMenuSide],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.css'
})
export class DashboardPage {

}
