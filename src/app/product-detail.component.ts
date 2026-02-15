import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from './product.service';
import { Product } from './product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page" *ngIf="product; else notFound">
      <a routerLink="/" class="back-link">← Ku noqo liiska</a>

      <div class="layout">
        <div class="image" *ngIf="product.imageUrls && product.imageUrls.length > 0; else noImage">
          <img [src]="product.imageUrls[0]" [alt]="product.title" />
        </div>
        <ng-template #noImage>
          <div class="image placeholder">No image</div>
        </ng-template>

        <div class="info">
          <h2>{{ product.title }}</h2>
          <p class="city">Magaalo: {{ product.city }}</p>
          <p class="price">{{ product.price | number : '1.0-0' }} $</p>
          <p class="description">
            {{ product.description }}
          </p>
          <p class="meta">
            Lagu daray: {{ product.createdAt | date : 'mediumDate' }}
          </p>
        </div>
      </div>
    </section>

    <ng-template #notFound>
      <section class="page">
        <p>Alaabta lama helin.</p>
        <a routerLink="/" class="back-link">Ku noqo liiska</a>
      </section>
    </ng-template>
  `,
  styleUrls: ['./product-detail.component.css'],
})
export class ProductDetailComponent {
  product: Product | null = null;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly productService: ProductService,
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = Number.isFinite(id) ? this.productService.getById(id) : null;
  }
}

