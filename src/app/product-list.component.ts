import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from './product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page">
      <header class="page-header">
        <h2>Alaabo la iibinayo</h2>
        <p>Raadi sariir ama alaab kale oo guriga ah.</p>
      </header>

      <div class="categories-section">
        <header class="section-header">
          <h3>Qaybaha</h3>
          <button class="all-link" (click)="selectedCategory.set(null)">Dhammaan</button>
        </header>

        <div class="categories-scroll">
          <div 
            class="category-item" 
            *ngFor="let cat of categories"
            [class.active]="selectedCategory() === cat.name"
            (click)="selectedCategory.set(cat.name)"
          >
            <div class="icon-box">
              <span class="icon">{{ cat.icon }}</span>
            </div>
            <span class="label">{{ cat.name }}</span>
          </div>
        </div>
      </div>

      <div *ngIf="filteredProducts().length === 0" class="empty">
        <p>Ma jiraan alaabo ku jira qaybtan.</p>
        <button class="clear-btn" (click)="selectedCategory.set(null)">Arag dhammaan</button>
      </div>

      <div class="grid" *ngIf="filteredProducts().length > 0">
        <article class="card" *ngFor="let product of filteredProducts()">
          <a [routerLink]="['/product', product.id]" class="card-link">
            <div class="card-image" *ngIf="(product.imageUrls && product.imageUrls.length > 0); else noImage">
              <img [src]="product.imageUrls[0]" [alt]="product.title" />
            </div>
            <ng-template #noImage>
              <div class="card-image placeholder">
                <span>No image</span>
              </div>
            </ng-template>

            <div class="card-body">
              <h3>{{ product.title }}</h3>
              <p class="city">{{ product.city }}</p>
              <p class="price">{{ product.price | number : '1.0-0' }} $</p>
              <p class="category-tag">{{ product.category }}</p>
            </div>
          </a>
        </article>
      </div>
    </section>
  `,
  styleUrls: ['./product-list.component.css'],
})
export class ProductListComponent {
  categories = [
    { name: 'Guriga', icon: '🛋️' },
    { name: 'Elektaroonig', icon: '💻' },
    { name: 'Gaadiid', icon: '🚗' },
    { name: 'Dharka', icon: '👕' },
    { name: 'Barashada', icon: '🎓' },
  ];

  selectedCategory = signal<string | null>(null);

  constructor(private readonly productService: ProductService) { }

  protected readonly products = computed(() => this.productService.products());

  protected readonly filteredProducts = computed(() => {
    const all = this.products();
    const cat = this.selectedCategory();
    if (!cat) return all;
    return all.filter(p => p.category === cat);
  });
}

