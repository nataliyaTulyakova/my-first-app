import { Component, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-app-custom-counter',
  styles: `
:host {
  display: block;
  width: 100%;
}
.child-counter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.2rem;
  border-radius: 14px;
  background: #f1f4ff;
  border: 1px solid #e0e6ff;
}
.counter-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
  color: #64748b;
  font-size: 0.9rem;
  text-align: left;
}
.counter-info strong {
  color: #4056c7;
  font-size: 1.7rem;
}
.child-counter button {
  flex-shrink: 0;
  background: #5269df;
  color: white;
}
.child-counter button:hover {
  background: #3e54c5;
}
@media (max-width: 420px) {
  .child-counter {
    flex-direction: column;
  }
  .counter-info {
    align-items: center;
    text-align: center;
  }
}
  `,
  template: 
  `
  <div class="child-counter">
  <div class="counter-info">
    <span>Значення дочірнього компонента</span>
    <strong>{{ count() }}</strong>
  </div>

  <button (click)="increment()">
    Збільшити <span>+1</span>
  </button>
</div>
  `,
})
export class AppCustomCounter {
  count = model<number>(0);
  increment() {
    // Оновлюємо значення сигналу. Батьківський компонент автоматично дізнається про зміни!
    this.count.update(value => value + 1);
  }
}

