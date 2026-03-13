// import { Component } from '@angular/core';
// import { ProductCardComponent } from '../producto/producto';
// import { ProductsService } from '../../services/producto.service';
// import { Product } from '../../models/producto.model';

// @Component({
//   selector: 'app-catalogo',
//   standalone: true,
//   imports: [ProductCardComponent],
//   templateUrl: './catalogo.html',
//   styleUrls: ['./catalogo.css'],
// })

// export class Catalogo {
//   products: Product[] = [];
//   constructor (private productService: ProductsService) {
//     this.products = this.productService.getAll();
//   } 
// }

//ESO DE ARRIBA ES V1

// import { Component, computed } from '@angular/core';
// import { toSignal } from '@angular/core/rxjs-interop';
// import { ProductCardComponent } from '../producto/producto';
// import { ProductsService } from '../../services/producto.service';
// import { Product } from '../../models/producto.model';

// @Component({
//   selector: 'app-catalogo',
//   standalone: true,
//   imports: [ProductCardComponent],
//   templateUrl: './catalogo.html',
//   styleUrls: ['./catalogo.css'],
// })

// export class CatalogoComponent {
//   // Signal con el arreglo de productos (valor inicial: [])
//   products: any;

//   constructor(private productsService: ProductsService) {
//     this.products = toSignal(this.productsService.getAll(), { initialValue: [] as Product[] });
//   }
// }

//ESO DE ARRIBA ES V2

import { Component, computed, signal } from '@angular/core';
import { Product } from '../../models/producto.model';
import { ProductsService } from '../../services/producto.service';
import { CarritoService } from '../../services/carrito.service';
import { ProductCardComponent } from '../product-card/product-card';
import { CarritoComponent } from '../carrito/carrito';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent, CarritoComponent],
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
})
export class CatalogoComponent {
  products = signal<Product[]>([]);
  inStockCount = computed(() => this.products().filter(p => p.inStock).length);

  constructor(
    private productsService: ProductsService,
    private carritoService: CarritoService
  ) {
    this.productsService.getAll().subscribe({
      next: (data) => this.products.set(data),
      error: (err) => console.error('Error cargando XML:', err),
    });
  }

  agregar(producto: Product) {
    this.carritoService.agregar(producto);
  }
}
