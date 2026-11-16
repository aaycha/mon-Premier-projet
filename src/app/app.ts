import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './sharedComponent/header/header';
import { Home } from './pages/home/home';
import { Footer } from './sharedComponent/footer/footer';
import { ListConf } from './list-conf/list-conf';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Home, ListConf, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('monPremierProjet');
}
