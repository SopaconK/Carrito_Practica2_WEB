import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Product } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    // pedir xml en texto plano
    return this.http.get('/productos.xml', { responseType: 'text' }).pipe(
      map((xmlText) => this.parseProductsXml(xmlText))
    );
  }

  private parseProductsXml(xmlText: string): Product[] {
    if (typeof DOMParser === 'undefined') {
      return [];
    }
    
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'application/xml');

    // <parsererror> si la cagaste en el xml
    if (doc.getElementsByTagName('parsererror').length > 0) {
      return [];
    }

    const nodes = Array.from(doc.getElementsByTagName('product'));

    return nodes.map((node) => ({
      id: this.getNumber(node, 'id'),
      name: this.getText(node, 'name'),
      price: this.getNumber(node, 'price'),
      imageUrl: this.getText(node, 'imageUrl'),
      category: this.getText(node, 'category'),
      description: this.getText(node, 'description'),
      inStock: this.getBoolean(node, 'inStock'),
    }));
  }

  private getText(parent: Element, tag: string): string {
    return parent.getElementsByTagName(tag)[0]?.textContent?.trim() ?? '';
  }

  private getNumber(parent: Element, tag: string): number {
    const value = this.getText(parent, tag);
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }

  private getBoolean(parent: Element, tag: string): boolean {
    const value = this.getText(parent, tag).toLowerCase();
    return value === 'true' || value === '1' || value === 'yes';
  }
}

    // private readonly products: Product[] = [
    //     {
    //         id: 1,
    //         name: 'Audifonos',
    //         price: 599,
    //         imageUrl: 'audifonosBL.webp',
    //         category: 'Audio',
    //         description: 'Audifonos inalambricos',
    //         inStock: true
    //     },
    //     {
    //         id: 2,
    //         name: 'Computadora HP',
    //         price: 1999,
    //         imageUrl: 'laptopHP.webp',
    //         category: 'Tecnologia',
    //         description: 'Laptop poderosa',
    //         inStock: true
    //     },
    //     {
    //         id: 3,
    //         name: 'Piedra',
    //         price: 3,
    //         imageUrl: 'piedraepica.webp',
    //         category: 'Miscelaneo',
    //         description: 'Util como arma',
    //         inStock: true
    //     },];
