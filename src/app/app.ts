import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Footer } from "./component/footer/footer";
import { Header } from './component/header/header';
@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet, Footer, Header, RouterModule],
  //  template: `
  //   <app-header></app-header>
  //   <router-outlet></router-outlet>
  //   <app-footer></app-footer>
  // `,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('frontend');
}
