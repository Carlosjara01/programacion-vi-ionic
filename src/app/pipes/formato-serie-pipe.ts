
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatoSerie'
})
export class FormatoSeriePipe implements PipeTransform {

  transform(valor: string): string {
    return valor.trim().toUpperCase();
  }

}
