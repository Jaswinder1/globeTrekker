import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: `./home.html`,
  styles: [`
    h1 { color: #1976d2; }
    p { font-size: 16px; }
    a { text-decoration: underline; }
  `]
})
export class Home {}
