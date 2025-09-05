
import { Gif } from "../interfaces/gif.interfaces";
import { GiphyItem } from "../interfaces/giphy.interfaces";

export class GifMapper {
    static mappGiphyItemToGif(item:GiphyItem):Gif{
        return {
            id: item.id,
            title: item.title,
            url: item.images.original.url
        }
    }
    static mappGiphyItemsToGifs(items:GiphyItem[]):Gif[]{
        return items.map(this.mappGiphyItemToGif)
    }
}