import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stockLabel'
})
export class StockLabelPipe implements PipeTransform {
  transform(stock: number, seuil: number = 5): string {
    if (stock <= 0) {
      return 'Rupture de stock';
    }
    if (stock <= seuil) {
      return `Stock faible (${stock})`;
    }
    return 'En stock';
  }
}