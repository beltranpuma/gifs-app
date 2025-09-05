import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuOption{
  icon:string,
  label:string,
  sublabel:string,
  router:string
}

@Component({
  selector: 'app-gifs-menu-side-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './gifs-menu-side-options.html',
  styleUrl: './gifs-menu-side-options.css'
})
export class GifsMenuSideOptions {
  menuOptions:MenuOption[] = [
    {
      icon: 'fa-solid fa-chart-line',
      label: 'Trending',
      sublabel: 'Gifs populares',
      router: '/dashboard/trending'
    },
    {
      icon: 'fa-solid fa-search',
      label: 'Search',
      sublabel: 'Encuentra tus gifs favoritos',
      router: '/dashboard/search'
    }
  ]

}
