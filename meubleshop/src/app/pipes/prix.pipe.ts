import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'prix'
})
export class PrixPipe implements PipeTransform {
  transform(value: number): string {
    const texte = Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return texte + ' DT';
  }
}