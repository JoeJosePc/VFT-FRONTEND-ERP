import { Pipe, type PipeTransform } from '@angular/core';

@Pipe({
  name: 'appFechaTexto',
})
export class FechaTextoPipe implements PipeTransform {

  transform(fechaISO: string | null | undefined): string {
    if (!fechaISO) {
      return '';
    }
    const fecha = new Date(fechaISO);

    const meses = [
      'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
      'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ];

    const dia = fecha.getDate();
    const mes = meses[fecha.getMonth()];
    const anio = fecha.getFullYear();

    let horas = fecha.getHours();
    const minutos = fecha.getMinutes().toString().padStart(2, '0');
    const ampm = horas >= 12 ? 'p.m.' : 'a.m.';

    horas = horas % 12 || 12;
    const horasFormateadas = horas.toString().padStart(2, '0');

    return `${dia} de ${mes} de ${anio} - ${horasFormateadas}:${minutos} ${ampm}`;
  }

}
