import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  //RouterOutlet
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('aula_angular_aula');
}
