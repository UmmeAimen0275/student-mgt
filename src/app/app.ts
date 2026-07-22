import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Sidebar } from './sidebar/sidebar';
import { Notification } from './notification/notification';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Sidebar,Footer,Notification],
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App 

{
  protected readonly title = signal('student-mgt');
}
