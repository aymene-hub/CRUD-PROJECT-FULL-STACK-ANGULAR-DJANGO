import { AfterViewInit, Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Product, ProductService } from '../product';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';





@Component({
  selector: 'app-home',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule, MatTableModule, FormsModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit {
  displayedColumns: string[] = ['id', 'name', 'description', 'price', 'brand', 'actions'];
  dataSource = new MatTableDataSource<Product>();

  constructor(private productService: ProductService) {}

  products: Product[] = [];
  price: any = undefined;
  prod: Product = {
    id: 0,
    name: '',
    description: '',
    price: this.price,
    brand: ''
  };

  ngAfterViewInit(): void {
    // This is a placeholder for any logic that needs to run after the view initializes.

    this.productService.getProducts().subscribe((data) => {
      this.products = data;
      this.dataSource = new MatTableDataSource<Product>(data);
    });
  }

  addProduct() {
    if (this.prod.id !== 0) {
      this.productService.editProduct(this.prod).subscribe({
      next: (data) => {
        console.log('Product edited successfully:', data);
        window.location.reload();
      },
      error: (error) => {
        console.error('Error editing product:', error);
      }
    });

    } else {
      this.productService.createProducts(this.prod).subscribe({
        next: (data) => {
          console.log('Product created successfully:', data);
          window.location.reload();
        },
        error: (error) => {
          console.error('Error creating product:', error);
        }
      });
    }
  }

  deleteProduct(product: Product) {
    if (confirm(`Are you sure you want to delete ${product.name}?`)) {
      // TODO: Call delete API when available
      console.log('Deleting product:', product);
      this.productService.deleteProduct(product.id).subscribe({
        next: () => {
          console.log('Product deleted successfully');
          window.location.reload();
        },
      });
    }
  }

  editProduct(product: Product) {
    this.prod = { ...product };
    window.scrollTo(0, 0);
    

    
  }

}
