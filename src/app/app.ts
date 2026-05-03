import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NotificationToastComponent } from './shared/components/notification-toast/notification-toast.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NotificationToastComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
