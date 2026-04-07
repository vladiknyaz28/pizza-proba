import { Component, OnInit, OnDestroy } from '@angular/core';
import {ProductType} from "../../../../types/product.type";
import {ProductService} from "../../../shared/services/product.service";
import { Subscription, tap } from "rxjs";
import { Router } from "@angular/router";



@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit, OnDestroy {


  constructor(private productService: ProductService, private router: Router ) { }

  products: ProductType[] = [];
  loading: boolean = false;
  private subscription: Subscription | null = null;

  ngOnInit(): void {
    // this.products = this.productService.getProducts();
    this.loading = true;
    this.subscription = this.productService.getProducts()
      .pipe(
        tap(() => {
          this.loading = false;
        })
      )
      .subscribe(
      {
        next: (data) => {
          this.products = data;
          console.log('next');
        },
        error: (error) => {
          console.log(error);
          this.router.navigate(['/']);
        }
      }
      )
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }


}
