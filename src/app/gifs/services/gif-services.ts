import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interfaces';

@Injectable({
  providedIn: 'root'
})
export class GifServices {
  private http=inject(HttpClient);

  

  loadTrendingGifs() {
   return this.http.get<GiphyResponse>(`${environment.gifUrl}/gifs/trending`,{
      params:{
        api_key:environment.gifApiKey,
        limit:'20',
        rating:'g'
      }
    })
  }

}