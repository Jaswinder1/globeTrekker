import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterLink, CommonModule],
  template: `
    <nav style="background:#1976d2;padding:10px;">
      <a routerLink="/" style="color:white;margin-right:15px;">Home</a>
      <a routerLink="/api-data" style="color:white;margin-right:15px;">API Data</a>
      <a routerLink="/feedback" style="color:white;">Feedback</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class App {}
