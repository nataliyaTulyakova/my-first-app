import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'maskinf',
  pure: true
})
export class MaskinfPipe implements PipeTransform {

  transform(
    value: string | null | undefined,
    limit: number = 4): string {

    if (!value) {
      return '';
    }

    // Якщо рядок має 4 або менше символів — повертаємо його без змін
    if (value.length <= limit) {
      return value;
    }

    // Кількість символів, які потрібно приховати
    const visiblePart = value.slice(-limit);

    // Кількість зірочок
    const hiddenPart = '*'.repeat(value.length - limit);

    return hiddenPart + visiblePart;
  }
}
