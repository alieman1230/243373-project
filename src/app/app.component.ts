import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ParkingFormComponent } from './components/parking-form/parking-form.component';
import { ParkingSlotsComponent } from './components/parking-slots/parking-slots.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, ParkingFormComponent, ParkingSlotsComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'Parking System API';
}
