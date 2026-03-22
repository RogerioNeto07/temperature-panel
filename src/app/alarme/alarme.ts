import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-alarme',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alarme.html'
})
export class AlarmeComponent {

  @Input() temperatura: number = 0;

}