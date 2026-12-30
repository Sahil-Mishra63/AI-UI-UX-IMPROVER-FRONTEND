
import { Component, OnInit, inject, signal } from '@angular/core';
import { ApiService } from './core/services/api';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  private apiService = inject(ApiService);

  apiMessage = signal('Checking backend connection...');
  databaseStatus = signal('');

  ngOnInit(): void {

    this.apiService.checkHealth().subscribe({

      next: (response) => {
        this.apiMessage.set(response.message);
        this.databaseStatus.set(response.database);

        console.log('Backend response:', response);
      },

      error: (error) => {
        console.error('Backend connection failed:', error);

        this.apiMessage.set('Backend connection failed!');
        this.databaseStatus.set('Unavailable');
      }

    });

  }
}
