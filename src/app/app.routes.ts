import { Routes } from '@angular/router';
import { CategoryForm } from './features/categories/category-form/category-form/category-form';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  { 
    path: 'login', 
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login) 
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard) 
  },
  
  // 📦 ROUTES DU MODULE PRODUITS
  { 
    path: 'products', 
    loadComponent: () => import('./features/products/product-list/product-list').then(m => m.ProductListComponent) 
  },
  { 
    path: 'products/new', // Pour la création
    loadComponent: () => import('./features/products/product-form/product-form').then(m => m.ProductFormComponent) 
  },
  { 
    path: 'products/edit/:id', // Pour la modification (avec paramètre ID dynamique)
    loadComponent: () => import('./features/products/product-form/product-form').then(m => m.ProductFormComponent) 
  },

  //{ path: '**', redirectTo: 'dashboard' },
  { 
    path: 'categories', 
    loadComponent: () => import('./features/categories/category-list/category-list').then(m => m.CategoryListComponent) 
  }
  ,
  { 
    path: 'categories/new', // Pour la création
    loadComponent: () => import('./features/categories/category-form/category-form/category-form').then(m => m.CategoryForm) 
  },
  { 
    path: 'categories/edit/:id', // Pour la modification (avec paramètre ID dynamique)
    loadComponent: () => import('./features/categories/category-form/category-form/category-form').then(m => m.CategoryForm) 
  }
];