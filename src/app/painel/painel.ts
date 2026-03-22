import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlarmeComponent } from '../alarme/alarme';

@Component({
  selector: 'app-painel',
  standalone: true,
  imports: [CommonModule, AlarmeComponent],
  templateUrl: './painel.html'
})
export class PainelComponent {

  temperatura: number = 30;

  aquecer() {
    this.temperatura += 10;
  }

  esfriar() {
    this.temperatura -= 10;
  }

}