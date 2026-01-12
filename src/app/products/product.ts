import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';


export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  brand: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private baseUrl = '/api/products/';
  constructor(private _httpclient: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this._httpclient.get<Product[]>(`${environment.apiUrl}${this.baseUrl}`);
  }

  createProducts(data: Product) {
    return this._httpclient.post<Product>(`${environment.apiUrl}${this.baseUrl}`, data);
  }

  deleteProduct(id: number) {
    return this._httpclient.delete<void>(`${environment.apiUrl}${this.baseUrl}${id}/`);
  }

  editProduct(data: Product) {
    return this._httpclient.put<Product>(`${environment.apiUrl}${this.baseUrl}${data.id}/`, data);
  }
}
