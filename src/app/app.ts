import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // 👈 Vérifie bien que cet import est présent !

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // 👈 On laisse UNIQUEMENT le RouterOutlet ici
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'Management_Systeme_Front-End';
}