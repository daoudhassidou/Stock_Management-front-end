import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 👈 1. AJOUTE ChangeDetectorRef ICI
import { ProductService } from '../product';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // 👈 1. AJOUTE CET IMPORT
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule], // 👈 2. METS-LE ICI DANS LES IMPORTS
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent implements OnInit {

  products: any[] = [];

  // 👈 2. INJECTE cdr DANS LE CONSTRUCTEUR
  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef 
    
  ) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        console.log("Données reçues de Spring Boot :", this.products);
        
        // 👈 3. FORCE ANGULAR À RE-DESSINER LE TABLEAU HTML
        this.cdr.detectChanges(); 
        this.products = data.sort((a, b) => a.id - b.id);
      },
      error: (err) => {
        console.error("Erreur :", err);
      }
    });
  }
    deleteProduct(id: number): void {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        // 🚀 Recharger instantanément le tableau sans le produit supprimé
        this.loadProducts();
      },
      error: (err) => {
        console.error('Erreur lors de la suppression', err);
        alert('Impossible de supprimer le produit.');
      }
    });
  }
}
  afficherName(name: string): void {
  alert("le nome du produit : " + name);
}
  afficherDescription(desc: string): void {
  alert("Description du produit : " + desc);
}
}