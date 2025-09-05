import { Component, inject, signal } from '@angular/core';
import { GifsList } from "../../components/gifs-list/gifs-list";
import { GifServices } from '../../services/gif-services';
import { GifMapper } from '../../mappers/gif.mapper';
import { Gif } from '../../interfaces/gif.interfaces';
// const imageUrls: string[] = [
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-1.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-2.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-3.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-4.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-5.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-6.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-7.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-8.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-9.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-10.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-11.jpg"
// ];

@Component({
  selector: 'app-trending-page',
  imports: [GifsList],
  templateUrl: './trending-page.html',
  styleUrl: './trending-page.css'
})
export class TrendingPage {
  // imagesUrls = signal(imageUrls);
  gifService=inject(GifServices);
  trendingGifs=signal<Gif[]>([]);

  constructor(){
    this.getGifs();
  }
  getGifs() {
    this.gifService.loadTrendingGifs().subscribe(
      {
        next: (resp) => {
          const gifs=GifMapper.mappGiphyItemsToGifs(resp.data);
        
         this.trendingGifs.set(gifs);
          console.log(this.trendingGifs());
        },
        error: (err) => {
          console.log('Error al cargar los gifs', err);
        }
      }
    );
  }

}
