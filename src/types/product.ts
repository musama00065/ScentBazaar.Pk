export type FragranceCategory = 'Men' | 'Women' | 'Unisex' | 'Gift Sets' | 'Best Sellers' | 'New Arrivals' | 'Offers';
export type FragranceGender = 'Men' | 'Women' | 'Unisex';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: FragranceCategory;
  gender: FragranceGender;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  isNew: boolean;
  description: string;
}
