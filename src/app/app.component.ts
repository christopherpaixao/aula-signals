import { Component, computed, effect, inject, signal } from '@angular/core';
import { OnPushComponent } from './components/on-push/on-push.component';
import { SignalExemploService } from './services/signal-exemplo.service';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [OnPushComponent, AsyncPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'aula-signals';
  private signalServiceExemplo = inject(SignalExemploService);
  protected exemploCount = signal(1);
  protected showCount = signal(true);

  protected exemploCount$ = toObservable(this.exemploCount);
  protected exemploCountSignal = toSignal(this.exemploCount$);

  protected exemploComputed = computed(() => {
    // console.log('COMPUTED ACIONADO!');
    if (this.showCount()) {
      return `${this.exemploCount()} computed!`;
    } else return 'NADA';
  });

  constructor() {
    effect(() => {
      console.log(`ALTEROU NO EFECT ${this.exemploCount()}`);
    });
  }

  executar() {
    this.exemploCount.update((atual) => atual + 1);

    // const meuObservable = this.signalServiceExemplo.count$.next(5);

    const meuSignal = this.signalServiceExemplo.getCount();
    // Set: Define o signal para um NOVO VALOR absoluto
    //this.exemplotCount.set(10);

    // Update: Atualiza o valor do signal com base no valor ATUAL
    // this.exemplotCount.update((atual) => ({
    //   ...atual,
    //   idade: atual.idade + 1,
    // }));
  }

  alterar() {
    this.showCount.update((atual) => !atual);
  }
}
