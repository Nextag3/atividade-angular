import { Component, Input } from '@angular/core'; 
import { CommonModule } from '@angular/common';    
import { Produto } from '../../produto.model';    

@Component({
  selector: 'app-product-card',
  standalone: true,           
  imports: [CommonModule],    
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  @Input() produto!: Produto;
}