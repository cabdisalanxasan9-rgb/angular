import { Injectable, signal } from '@angular/core';
import { Product } from './product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private _products = signal<Product[]>([
    {
      id: 1,
      title: 'Sariir weyn (Queen size)',
      description: 'Sariir alwaax adag ah oo cusub, waxaa la socota joodariyaal.',
      price: 450,
      city: 'Hargeisa',
      category: 'Guriga',
      imageUrls: [
        'https://images.pexels.com/photos/37347/bed-bedroom-hotel-luxury.jpg?auto=compress&cs=tinysrgb&w=800'
      ],
      createdAt: new Date(),
    },
    {
      id: 2,
      title: 'Sofa 3‑qof ah',
      description: 'Sofa nadiif ah oo la isticmaalay 1 sano oo keliya.',
      price: 280,
      city: 'Mogadishu',
      category: 'Guriga',
      imageUrls: [
        'https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      createdAt: new Date(),
    },
  ]);

  readonly products = this._products.asReadonly();

  addProduct(data: Omit<Product, 'id' | 'createdAt'>) {
    const current = this._products();
    const nextId = current.length ? Math.max(...current.map((p) => p.id)) + 1 : 1;
    const product: Product = {
      ...data,
      id: nextId,
      createdAt: new Date(),
    };
    this._products.set([product, ...current]);
    return product;
  }

  getById(id: number) {
    return this._products().find((p) => p.id === id) ?? null;
  }
}

