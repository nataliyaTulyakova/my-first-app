
import { Pipe, PipeTransform } from '@angular/core';

export interface TruncateResult {
  text: string;
  ending: string;
}

@Pipe({
  name: 'truncate',
  standalone: true,
  pure: true
})
export class TruncatePipe implements PipeTransform {

  transform(
    value: string | null | undefined,
    limit: number = 20,
    ending: string = '...'
  ): TruncateResult {

    if (!value) {
      return { text: '', ending: '' };
    }

    const trimmed = value.trim();

    // Якщо текст коротший за ліміт — не обрізаємо його
    if (trimmed.length <= limit) {
      return { text: trimmed, ending: '' };
    }

    // Обрізаємо текст
    let truncated = trimmed.slice(0, limit);

    // Не розриваємо слово
    const lastSpaceIndex = truncated.lastIndexOf(' ');

    if (lastSpaceIndex > 0) {
      truncated = truncated.slice(0, lastSpaceIndex);
    }

    // Видаляємо розділові знаки в кінці
    truncated = truncated.replace(/[.,!?;:\s]+$/, '');

    return {
      text: truncated,
      ending: ending
    };
  }
}
