import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  TemplateRef, ViewChild
} from '@angular/core';
import {CartService} from "../../../shared/services/cart.service";
import {from, map, observable, Observable, Subject, Subscription} from "rxjs";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {PopupComponent} from "../../../shared/components/popup/popup.component";
import {environment} from "../../../../environments/environment";


@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
})
export class MainComponent implements OnInit, OnDestroy, AfterViewInit {

  // private observable: Observable<number>;
  private subject: Subject<number>;


  constructor(public cartService: CartService) {
    this.subject = new Subject<number>();
    let count = 0;
    const interval = setInterval(() => {
      this.subject.next(count++);
    },1000);
    const timeout1 = setTimeout(() => {
      this.subject.complete();
    },4000);


   // this.observable = from([1,2,3,4,5]);
  //   this.observable = new Observable((observable) => {
  //     let count = 0;
  //     const interval = setInterval(() => {
  //       observable.next(count++);
  //     },1000);
  //     const timeout1 = setTimeout(() => {
  //       observable.complete();
  //     },4000);
  //     const timeout2 = setTimeout(() => {
  //       observable.error('world');
  //     },5000);
  //
  //     return {
  //       unsubscribe() {
  //         clearInterval(interval);
  //         clearTimeout(timeout1);
  //         clearTimeout(timeout2);
  //       }
  //     }
  //   });
  }

  private subscription: Subscription | null = null;



  ngOnInit(): void {

    console.log(environment.production);
    // const myModalAlternative = new bootstrap.Modal('#myModal', {});
    // myModalAlternative.show();

    this.subscription = this.subject
      .pipe(
        map((number) => {
          return number * 10;
        })
      )
      .subscribe(
      {
        next: (param: number) => {
          console.log('subscriber 1: ',param);
        },
        error: (error: string) => {
          console.log('error!!! ' + error);
        }
      }
    );
  }

  @ViewChild(PopupComponent)
  private popupComponent!: PopupComponent;

  ngAfterViewInit(): void {
    // this.popupComponent.open();

    // this.modalService.open(this.popup, {});
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  test() {

    this.subject
      .pipe(
        map((number) => {
          return 'Число: ' + number;
        })
      )
      .subscribe((param: string) => {
      console.log('subscriber 2: ', param);
    });
  }


}
