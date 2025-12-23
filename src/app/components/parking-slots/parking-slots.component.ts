import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ParkingService } from '../../services/parking.service';
import { CarService, Car } from '../../services/car.service';

@Component({
  selector: 'app-parking-slots',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './parking-slots.component.html'
})
export class ParkingSlotsComponent implements OnInit {
  cars: Car[] = [];
  loading = false;
  error = '';

  constructor(
    public parkingService: ParkingService,
    private carService: CarService
  ) {}

  ngOnInit() {
    this.fetchCars();
  }

  fetchCars() {
    this.loading = true;
    this.carService.getCars().subscribe({
      next: (data) => {
        this.cars = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to fetch cars';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
