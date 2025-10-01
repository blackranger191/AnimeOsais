
export interface Product {
  id: number;
  name: string;
  series: string;
  category: 'Figures' | 'Posters' | 'Merchandise';
  price: number;
  description: string;
  images: string[];
  stock: number;
  rating: number;
  reviews: Review[];
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem extends Product {
  quantity: number;
}
