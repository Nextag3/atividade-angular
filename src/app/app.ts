import { Component } from '@angular/core';
import { ProductListComponent } from './components/product-list/product-list';
import { MicroondasComponent } from './microondas/microondas';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, MicroondasComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}