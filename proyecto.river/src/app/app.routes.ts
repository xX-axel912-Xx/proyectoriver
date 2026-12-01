import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Producto } from './pages/productos/productos';
import { Contacto }  from './pages/contacto/contacto'; 
import { NotFound }  from './pages/not-found/not-found'; 

export const routes: Routes = [
     { path: '',          component: Inicio },      // / → inicio 
  { path: 'productos', component: Producto }, // /productos 
  { path: 'contacto',  component: Contacto },  // /contacto 
  { path: '**',        component: NotFound },  // cualquier otra URL
];

