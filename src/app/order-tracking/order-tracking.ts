import { Component,signal } from '@angular/core';
type OrderStatus = 'pending' | 'shipping' | 'delivered' | 'cancelled';
@Component({
  imports: [],
  selector: 'app-order-tracking',
  styleUrl: './order-tracking.css',
  templateUrl: './order-tracking.html',
})

export class OrderTracking {

  protected orderStatus = signal<OrderStatus>('pending');

  statuses = [
  { value: 'pending', label: 'Очікує підтвердження' },
  { value: 'shipping', label: 'В дорозі' },
  { value: 'delivered', label: 'Доставлено' },
  { value: 'cancelled', label: 'Скасовано' }
] as const;

  changeStatus(status: OrderStatus) {
    this.orderStatus.set(status);
  }
}

