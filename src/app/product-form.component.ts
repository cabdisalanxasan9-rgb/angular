import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from './product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page">
      <header class="header">
        <button class="back-btn" (click)="router.navigate(['/'])">
          <span class="icon">←</span>
        </button>
        <h2>Soo geli xayeysiis</h2>
      </header>

      <form class="form" (ngSubmit)="submit()">
        <div class="section">
          <label class="section-title">Sawirada alaabta</label>
          <div class="image-upload-row">
            <div class="upload-placeholder dashed" (click)="fileInput.click()">
              <span class="icon">📷</span>
              <span class="label">SOO GELI</span>
              <input 
                #fileInput 
                type="file" 
                (change)="onFilesSelected($event)" 
                accept="image/*" 
                multiple 
                style="display: none"
              >
            </div>
            
            <div class="preview-container" *ngFor="let preview of imagePreviews; let i = index">
              <img [src]="preview" class="upload-placeholder preview-img">
              <button type="button" class="remove-img" (click)="removeImage(i)">×</button>
            </div>
            
            <div class="upload-placeholder gray" *ngIf="imagePreviews.length === 0">
              <span class="icon">⌚</span>
            </div>
          </div>
          <p class="helper-text">Waxaad soo gelin kartaa ilaa 5 sawir.</p>
        </div>

        <label>
          Cinwaanka
          <input
            type="text"
            [(ngModel)]="model.title"
            name="title"
            required
            placeholder="Tusaale: iPhone 13 Pro Max"
          />
        </label>

        <label>
          Qiimaha ($)
          <div class="price-input-wrapper">
            <span class="currency">$</span>
            <input
              type="number"
              [(ngModel)]="model.price"
              name="price"
              required
              placeholder="0.00"
            />
          </div>
        </label>

        <label>
          Qaybta
          <select [(ngModel)]="model.category" name="category" required>
            <option value="" disabled selected>Dooro qaybta alaabta</option>
            <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>
          </select>
        </label>

        <label>
          Sharaxaad
          <textarea
            [(ngModel)]="model.description"
            name="description"
            rows="4"
            required
            placeholder="Ka sheeg wax badan oo ku saabsan alaabtaada..."
          ></textarea>
        </label>

        <input type="hidden" [(ngModel)]="model.city" name="city" />

        <button type="submit" class="submit-btn" [disabled]="!model.title || !model.category">
          Soo dhig alaabta
        </button>
      </form>
    </section>
  `,
  styleUrls: ['./product-form.component.css'],
})
export class ProductFormComponent {
  model = {
    title: '',
    description: '',
    price: 0,
    city: 'Hargeisa',
    category: '',
  };

  imagePreviews: string[] = [];

  categories = [
    'Guriga',
    'Elektaroonig',
    'Gaadiid',
    'Dharka',
    'Barashada'
  ];

  constructor(
    private readonly productService: ProductService,
    public readonly router: Router,
  ) { }

  onFilesSelected(event: any) {
    const files = event.target.files as FileList;
    if (!files || files.length === 0) return;

    // Limit to 5 total images
    const remaining = 5 - this.imagePreviews.length;
    const toAdd = Array.from(files).slice(0, remaining);

    toAdd.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreviews.push(e.target.result);
      };
      reader.readAsDataURL(file);
    });
  }

  removeImage(index: number) {
    this.imagePreviews.splice(index, 1);
  }

  submit() {
    if (!this.model.title || !this.model.description || !this.model.price || !this.model.category) {
      return;
    }

    const product = this.productService.addProduct({
      title: this.model.title,
      description: this.model.description,
      price: Number(this.model.price),
      city: this.model.city,
      category: this.model.category,
      imageUrls: [...this.imagePreviews],
    });

    this.router.navigate(['/product', product.id]);
  }
}

