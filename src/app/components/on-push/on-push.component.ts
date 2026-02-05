import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'on-push',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <p>OnPushComponent Valor: {{ valor() }}</p>`,
})
export class OnPushComponent {
  // valor = 1;
  valor = signal(1);

  constructor() {
    // setInterval(() => {
    //   this.valor++;
    //   console.log('OnPushComponent valor incrementado para', this.valor);
    // }, 2000);

    setInterval(() => {
      this.valor.update((atual) => atual + 1);
      console.log('OnPushComponent valor incrementado para', this.valor());
    }, 2000);
  }
}
