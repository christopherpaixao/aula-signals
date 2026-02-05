import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SignalExemploService {
  // private count$ = new BehaviorSubject(1);

  // getCount$() {
  //   return this.count$.asObservable();
  // }

  private count = signal(1);

  getCount() {
    return this.count.asReadonly();
  }

  
}
