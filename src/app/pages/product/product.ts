import { CommonModule } from '@angular/common';
import { HttpClient,HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-product',
  imports: [ CommonModule, HttpClientModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  products: any[]=[]

  constructor(private http: HttpClient) {}

   ngOnInit() {
    this.http.get('https://dummyjson.com/products')
      .subscribe({
        next: (data: any) => {
          //console.log(data);      
          this.products = data.products;  
          console.log(this.products)
          //console.log(this.products.length)
          //console.log(this.products.images[0])
        },
        error: (err) => console.error(err)
      });
        
    }




}
