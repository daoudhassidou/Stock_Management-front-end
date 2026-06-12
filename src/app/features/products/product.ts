import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../../shared/models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  // L'URL de ton API Spring Boot
  private apiUrl = 'http://localhost:8080/products';

  // On injecte le client HTTP d'Angular dans le constructeur
  constructor(private http: HttpClient) { }

  // Méthode pour récupérer tous les produits (Retourne un Observable)
  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  // 2. LIRE UN SEUL PRODUIT (Utile pour remplir le formulaire de modification)
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }
  // 3. CRÉER (Ajouter un produit)
  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product);
  }
  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }
  deleteProduct(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
}
}