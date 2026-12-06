import { Component, signal } from '@angular/core';
import { AppCustomCounter } from '../app-custom-counter/app-custom-counter';

type CounterMode = 'signal' | 'variable';

@Component({
  standalone: true,
  imports: [AppCustomCounter],
  selector: 'app-counter',
  styles: `
:host {
  display: block;
  padding: 2rem;
}
.card {
  width: min(100%, 520px);
  box-sizing: border-box;
  margin: 1rem auto;
  padding: 2rem;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 10px 30px rgb(30 41 59 / 8%);
  text-align: center;
}
h2 {
  margin: 0 0 1.5rem;
  color: #263568;
  font-size: 1.7rem;
}
h3 {
  margin: 1.5rem 0;
  color: #334155;
  font-size: 1.1rem;
}
.mode-label {
  color: #64748b;
  font-size: 1rem;
}
.mode-label strong {
  display: inline-block;
  margin-left: 0.3rem;
  padding: 0.35rem 0.8rem;
  border-radius: 20px;
  background: #e9edff;
  color:  #dd56c7;
}
.value {
  margin: 1.5rem 0;
  color: #64748b;
}
.value strong {
  display: block;
  margin-top: 0.4rem;
  color: #dd56c7;
  font-size: 2.8rem;
  font-weight: 700;
}
button {
  padding: 0.75rem 1.4rem;
  border: none;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}
.toggle {
  background: #5269df;
  color: white;
  box-shadow: 0 4px 10px rgb(82 105 223 / 20%);
}
.toggle:hover {
  background: #3e54c5;
  transform: translateY(-2px);
}
.reset {
  margin-top: 1.5rem;
  background: #eef0f6;
  color: #475569;
}
.reset:hover {
  background: #dfe3ee;
}
@media (max-width: 600px) {
  :host {
    padding: 0.5rem;
  }
  .card {
    padding: 1.25rem;
  }
}`,
  template: `
  <div class="card">
  <h2>Лічильник</h2>
  <p class="mode-label">
    Поточний режим:
    <strong> {{ mode() === 'signal' ? 'Сигнал' : 'Змінна' }} </strong>
  </p>
  <button class="toggle" (click)="toggleMode()"> Перемкнути режим </button>

  @if (mode() === 'signal') {
    <p class="value">
      Значення батьківського компонента <strong>{{ parentCount() }}</strong>
    </p>
    <app-app-custom-counter [(count)]="parentCount" />
  } @else {
    <p class="value">
      Значення батьківського компонента <strong>{{ parentCountVal }}</strong>
    </p>
    <app-app-custom-counter [(count)]="parentCountVal" />
  }
  <button class="reset" (click)="reset()">
    Очистити
  </button>
</div>
  `
})
export class Counter {
  parentCount = signal(10);
  parentCountVal = 10;

  mode = signal<CounterMode>('signal');

  toggleMode(): void {
    if (this.mode() === 'signal') {
      this.parentCountVal = this.parentCount();
      this.mode.set('variable');
    } else {
      this.parentCount.set(this.parentCountVal);
      this.mode.set('signal');
    }
  }

  reset(): void {
    if (this.mode() === 'signal') {
      this.parentCount.set(0);
    } else {
      this.parentCountVal = 0;
    }
  }
}
