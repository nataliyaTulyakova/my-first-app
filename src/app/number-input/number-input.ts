import { Component } from '@angular/core';
import { OnlyNumbers } from '../shared/only-numbers';

@Component({
  imports: [OnlyNumbers],
  selector: 'app-number-input',
  styles: `
    :host {
      display: block;
      padding: 1.5rem;
    }
    .number-card {
      max-width: 420px;
      margin: 2rem auto;
      padding: 2rem;
      background: #fff;
      border: 1px solid #e2e8f0;
      border-radius: 18px;
      box-shadow: 0 8px 24px rgb(30 41 59 / 8%);
    }
    h2 {
      margin: 0 0 1.5rem;
      color: #263568;
      font-size: 1.4rem;
      text-align: center;
    }
    label {
      display: block;
      margin-bottom: 0.6rem;
      color: #475569;
      font-size: 0.95rem;
      font-weight: 600;
    }
    input {
      width: 100%;
      box-sizing: border-box;
      padding: 0.85rem 1rem;
      border: 1.5px solid #cbd5e1;
      border-radius: 10px;
      outline: none;
      background: #f8fafc;
      color: #263568;
      font-size: 1.1rem;
      letter-spacing: 0.08em;
      transition: border-color 0.2s, box-shadow 0.2s,
                  background 0.2s;
    }
    input::placeholder {
      color: #94a3b8;
      font-size: 0.9rem;
      letter-spacing: normal;
    }
    input:focus {
      border-color: #5269df;
      background: #fff;
      box-shadow: 0 0 0 4px rgb(82 105 223 / 12%);
    }
    .hint {
      margin: 0.7rem 0 0;
      color: #94a3b8;
      font-size: 0.8rem;
    }
  `,
  template: `
    <div class="number-card">
      <h2>Введення цифрового коду</h2>
      <label for="numbers">Цифровий код:</label>
      <input id="onlynumbers" type="text" appOnlyNumbers placeholder="Введіть лише цифри" 
       inputmode="numeric"/>
      <p class="hint">
        Дозволено вводити тільки цифри від 0 до 9
      </p>
    </div>
  `
})
export class NumberInput {}

