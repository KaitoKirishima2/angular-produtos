import { Component } from '@angular/core';

interface Produto {
  id: number;
  nome: string;
  preco: number;
}

@Component({
  imports: [],
  selector: 'app-produtos',
  styleUrl: './produtos.css',
  templateUrl: './produtos.html',
})
export class Produtos {
  
  protected readonly produtos: Produto[] = [
    { id: 1, nome: 'Produto A', preco: 10.99 },
    { id: 2, nome: 'Produto B', preco: 150 },
    { id: 3, nome: 'Produto C', preco: 5.49 },
  ];

  protected temCasasDecimais(preco: number): boolean {
    const caracteres = preco.toString().split('');
    return caracteres.findIndex((caractere) => caractere === '.') !== -1;
  }
  
}
