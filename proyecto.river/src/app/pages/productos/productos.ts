import { Component } from '@angular/core';
import { Productoss } from '../../models/producto/producto';
import { ProductoCard } from '../../component/producto-card/producto-card';

@Component({
  selector: 'app-productos',
  imports: [ ProductoCard],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Producto {
Producto: Productoss[] = [
  {
    id:1,
    nombre: 'camiseta titular temp 25/26',
    precio: 45.000,
    imagen: 'rivertit'
  }
]
}
