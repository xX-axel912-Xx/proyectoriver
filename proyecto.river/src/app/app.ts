import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './component/footer/footer';
import { Navbar } from './component/navbar/navbar';
import { Producto } from './models/producto/producto';
import { Contacto } from './pages/contacto/contacto';
import { Inicio } from './pages/inicio/inicio';
import { NotFound } from './pages/not-found/not-found';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer, Navbar, Producto, Contacto],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyecto.river');
}

