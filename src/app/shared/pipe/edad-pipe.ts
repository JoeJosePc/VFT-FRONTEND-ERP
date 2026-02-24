import { Pipe, type PipeTransform } from '@angular/core';

@Pipe({
  name: 'appEdad',
})
export class EdadPipe implements PipeTransform {

  transform(fechaNacimiento: string | Date | null | undefined): string | '' {
    if (!fechaNacimiento) return '';

    const nacimiento = new Date(fechaNacimiento);
    const hoy = new Date();

    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }
    const edadFinal = edad + ' años';
    return edadFinal;
  }

}
