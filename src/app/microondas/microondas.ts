import { Component } from '@angular/core';

@Component({
  selector: 'app-microondas',
  standalone: true,
  imports: [],
  templateUrl: './microondas.html',
  styleUrls: ['./microondas.scss']
})
export class MicroondasComponent {

  tempo: number = 0;

  adicionarNumero(numero: string) {
    this.tempo = Number(this.tempo.toString() + numero);
  }

  limpar() {
    this.tempo = 0;
  }

  adicionar30() {
    this.tempo += 30;
  }

  adicionar1Min() {
    this.tempo += 60;
  }

  iniciar() {
    alert('Microondas iniciado por ' + this.tempo + ' segundos');
  }
}