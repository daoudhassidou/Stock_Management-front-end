import { Category } from './category.model';
import { Supplier } from './supplier.model';

export interface Product {
  id?: number; // Optionnel lors de la création
  name: string;
  description: string;
  price: number;
  stockQty: number;
  category?: Category;
  fournisseur?: Supplier;
}