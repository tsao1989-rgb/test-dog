export interface Product {
  id: string;
  name: string;
  rating: number;
  price: number;
  image: string;
  badge?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  productContext?: string;
}
