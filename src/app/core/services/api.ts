
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

export interface HealthResponse {
  success: boolean;
  message: string;
  database: string;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})

export class ApiService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  checkHealth(): Observable<HealthResponse> {
    return this.http.get<HealthResponse>(
      `${this.apiUrl}/health`
    );
  }
}
