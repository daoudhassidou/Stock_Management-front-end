import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 👈 1. AJOUTE ChangeDetectorRef ICI
import { CategoryService } from './category';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // 👈 1. AJOUTE CET IMPORT
@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, RouterModule], // 👈 2. METS-LE ICI DANS LES IMPORTS
  templateUrl: './category-list.html',
  styleUrl: './category-list.css'
})
export class CategoryListComponent implements OnInit {

  category: any[] = [];

  // 👈 2. INJECTE cdr DANS LE CONSTRUCTEUR
  constructor(
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef 
    
  ) { }

  ngOnInit(): void {
    this.loadCategorys();
  }

  loadCategorys(): void {
    this.categoryService.getCategorys().subscribe({
      next: (data) => {
        this.category = data;
        console.log("Données reçues de Spring Boot :", this.category);
        
        // 👈 3. FORCE ANGULAR À RE-DESSINER LE TABLEAU HTML
        this.cdr.detectChanges(); 
        this.category = data.sort((a, b) => (a.id ?? 0) - (b.id ?? 0));
      },
      error: (err) => {
        console.error("Erreur :", err);
      }
    });
  }
    deleteCategory(id: number): void {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        // 🚀 Recharger instantanément le tableau sans le produit supprimé
        this.loadCategorys();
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