import { Component } from '@angular/core';
import { PainelComponent } from './painel/painel';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PainelComponent],
  templateUrl: './app.html'
})
export class App {}
