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
    nombre: 'Camiseta titular temp 85/86',
    precio: 45.000,
    imagen: 'camiseta86river.webp'
  },

  {
    id:2,
    nombre: 'Camista titular final 2018',
    precio: 45.000,
    imagen: 'camiseta2018river.webp'
  },

  {
    id:3,
    nombre: 'Camiseta titular temp 95/96',
    precio: 50.000,
    imagen: 'camiseta96river.webp'
  },

  {
    id:4,
    nombre: 'Camperon river bordo',
    precio: 65.000,
    imagen: 'camperonriverbordo.webp'
  },

  {
    id:5,
    nombre: 'Short deportivo rojo',
    precio: 35.000,
    imagen: 'shortriverrojo.webp'
  },

  {
    id:6,
    nombre: 'Remera negra musculosa',
    precio: 40.000,
    imagen: 'musculosarivernegro.webp'
  },

  {
    id:7,
    nombre: 'Mini estadio de colección',
    precio: 35.000,
    imagen: 'miniestadioriver.webp'
  },

  {
    id:8,
    nombre: 'Cuadro river para decoración',
    precio: 20.000,
    imagen: 'cuadroriver.webp'
  },

  {
    id:9,
    nombre: 'Cuadro led river',
    precio: 25.000,
    imagen: 'cuadroledriver.webp'
  },
]
}
