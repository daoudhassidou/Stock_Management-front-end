import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CategoryService } from '../../category-list/category';
import { Category } from '../../../../shared/models/category.model';

@Component({
  selector: 'app-category-form',
  standalone: true, // Ajouté si tu es en mode Standalone
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css',
})
export class CategoryForm implements OnInit {
  
  // 🚀 Renommé en 'category' (singulier) car le formulaire gère UNE SEULE catégorie
  category: Category = { name: '', description: '' }; 
  isEditMode = false;

  constructor(
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      
      // 🚀 Correction ici : On récupère UNE catégorie par son ID (Crée la méthode dans ton service si besoin)
      this.categoryService.getCategoryById(+id).subscribe({
        next: (data) => this.category = data,
        error: (err) => console.error('Erreur lors du chargement de la catégorie', err)
      });
    }
  }

  saveCategory(): void {
    if (this.isEditMode && this.category.id) {
      // Mode Modification
      this.categoryService.updateCategory(this.category.id, this.category).subscribe({
        next: () => {
          this.router.navigate(['/categories']);
        },
        error: (err) => console.error('Erreur de modification', err)
      });
    } else {
      // Mode Création
      const categoryToSend = {
        name: this.category.name,
        description: this.category.description // 🚀 Fixé ! 'this.category' existe maintenant
      };

      console.log("Objet envoyé à Spring Boot :", JSON.stringify(categoryToSend));

      this.categoryService.createCategory(categoryToSend as any).subscribe({
        next: () => {
          this.router.navigate(['/categories']);
        },
        error: (err) => console.error('Erreur de création', err)
      });
    }
  }
}