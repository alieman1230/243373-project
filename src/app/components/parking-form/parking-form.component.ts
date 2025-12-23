import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ParkingService } from '../../services/parking.service';

@Component({
  selector: 'app-parking-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './parking-form.component.html'
})
export class ParkingFormComponent {
  slotNumber = '';
  vehicleNumber = '';
  errorMessage = '';

  constructor(private parkingService: ParkingService) {}

  addParking() {
    if (!this.slotNumber.trim() || !this.vehicleNumber.trim()) {
      this.errorMessage = 'Cannot add parking. All fields are required.';
      return;
    }

    this.errorMessage = '';
    this.parkingService.add({
      slotNumber: this.slotNumber,
      vehicleNumber: this.vehicleNumber
    });

    this.slotNumber = '';
    this.vehicleNumber = '';
  }
}
