import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import products from '../assets/products.json';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  search = '';
  selected: any = null;
  products = products;

  get filtered() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.search.toLowerCase())
    );
  }

  open(p: any) { this.selected = p; }
  close() { this.selected = null; }
}
