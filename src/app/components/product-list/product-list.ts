import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Produto } from '../../produto.model';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCard],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.scss']
})
export class ProductListComponent {
  produtos: Produto[] = [
    { 
      nome: 'Setup Gamer RGB', 
      preco: 4500, 
      categoria: 'Setups', 
      imagem: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=500' 
    },
    { 
      nome: 'Teclado Mecânico Custom', 
      preco: 599, 
      categoria: 'Periféricos', 
      imagem: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500' 
    },
    { 
      nome: 'Mouse Gamer Pro', 
      preco: 299, 
      categoria: 'Periféricos', 
      imagem: 'https://imgs.search.brave.com/8UjO0mW0_s4IhqcXt5u7nWye2LKgZl1SQmgOWrWGHvg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF82MTA5MTUt/Q0JUODEyMzExODA2/NzZfMTIyMDI0LUYt/bS1tb3VzZS1nYW1l/ci14Ni0yNjAwMGRw/aS1wYXczMzk1LXNl/bS1maW8tdXNiLndl/YnA' 
    }
  ];

  produtoSelecionado?: Produto;

  selecionar(p: Produto) {
    this.produtoSelecionado = p;
  }
}