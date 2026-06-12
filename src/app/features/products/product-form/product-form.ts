import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from '../product';
import { Product } from '../../../shared/models/product.model';
import { CategoryService } from '../../categories/category-list/category'; // 🚀 1. Importation du service
import { Category } from '../../../shared/models/category.model';// 🚀 2. Importation du modèle

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-form.html'
})
export class ProductFormComponent implements OnInit {
  product: Product = { name: '', description: '', price: 0, stockQty: 0 };
  categories: Category[] = []; // 🚀 3. Tableau pour stocker toutes les catégories
  isEditMode = false;
  

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    // On vérifie si on a un ID dans l'URL (si oui, on est en mode Modification)
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      // On charge les données du produit depuis le serveur pour pré-remplir les champs
      this.productService.getProductById(+id).subscribe({
        next: (data) => this.product = data,
        error: (err) => console.error('Erreur lors du chargement du produit', err)
      });
    }
  }
  loadCategories(): void {
    this.categoryService.getCategorys().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => console.error('Erreur chargement catégories', err)
    });
  }

  saveProduct(): void {
    if (this.isEditMode && this.product.id) {
      // Mode Modification : On appelle UPDATE
      this.productService.updateProduct(this.product.id, this.product).subscribe({
        next: () => {
          
          this.router.navigate(['/products']);
        },
        error: (err) => console.error('Erreur de modification', err)
      });
    } else{
      // Mode Création : On appelle CREATE

      // 1. On prépare un objet tout neuf sans l'ID
      const productToSend = {
        name: this.product.name,
        description: this.product.description,
        price: Number(this.product.price),       // 🛡️ Forcer la conversion en Nombre
        stockQty: Number(this.product.stockQty),
        category: {
          id: 1 // 👈 L'ID de la catégorie qui existe dans ton pgAdmin
        },
        fournisseur: {
          id: 1 // 👈 L'ID du fournisseur qui existe dans ton pgAdmin
        } // 🛡️ Forcer la conversion en Nombre
      };

      // 2. 🔍 ESPION : Regarde dans ta console F12 pour voir ce qu'on envoie !
      console.log("Objet envoyé à Spring Boot :", JSON.stringify(productToSend));

      this.productService.createProduct(productToSend as any).subscribe({
        next: () => {
          this.router.navigate(['/products']);
        },
        error: (err) => console.error(err)
      });
    }

  }

}