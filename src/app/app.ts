import { Component, signal } from '@angular/core';
import { Produtos } from './produtos/produtos';
@Component({
  imports: [Produtos],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('meu-projeto');
}
