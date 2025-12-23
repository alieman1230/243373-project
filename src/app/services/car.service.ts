import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Car {
  id: number;
  name: string;
  model: string;
  color: string;
}

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private apiUrl = 'cars.json';



  constructor(private http: HttpClient) {}

  getCars(): Observable<Car[]> {
    return this.http.get<Car[]>(this.apiUrl);
  }
}
