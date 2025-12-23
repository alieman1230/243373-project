import { Injectable } from '@angular/core';

export interface ParkingSlot {
  slotNumber: string;
  vehicleNumber: string;
}

@Injectable({
  providedIn: 'root'
})
export class ParkingService {
  private slots: ParkingSlot[] = [];

  add(slot: ParkingSlot) {
    this.slots.push(slot);
  }

  getAll(): ParkingSlot[] {
    return this.slots;
  }
}
