import {Restaurant} from './restaurant.model';
import {Category} from './category.model';



export interface MenuItem {
  itemId:number;
  restaurant: Restaurant;
  itemName: string;
  description: string;
  price:number;
  category: Category;
  isVegetarian?: boolean;
  isAvailable?: boolean;
  averageRating: number;
  ratingCount?: number;
  ratings: number[];
}
