export interface ProductSpec {
  label: string;
  value: string;
}

export type VisualType =
  | 'headphones'
  | 'keyboard'
  | 'watch'
  | 'speaker'
  | 'mouse'
  | 'lamp'
  | 'jacket'
  | 'charger'
  | 'glasses'
  | 'backpack'
  | 'flask'
  | 'case';

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  originalPrice: number | null;
  rating: number;
  reviewCount: number;
  badge?: string;
  section: string[];
  shortDesc: string;
  description: string;
  specs: ProductSpec[];
  visualType: VisualType;
  accentColor: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface DemoUser {
  name: string;
  email: string;
}

export interface OrderRecord {
  orderNumber: string;
  date: string;
  items: CartItem[];
  total: number;
  status: string;
}