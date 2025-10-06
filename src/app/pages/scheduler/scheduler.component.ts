import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-scheduler',
  standalone: true,
  imports: [CommonModule, FormsModule], // << ADD THESE
  templateUrl: './scheduler.component.html',
  styleUrls: ['./scheduler.component.scss']
})
export class SchedulerComponent {
  providers = [{ name: 'Dr. Smith' }, { name: 'Dr. Jane' }];
  facilities = [{ name: 'Clinic A' }, { name: 'Clinic B' }];
  selectedProvider: any = null;
  selectedFacility: any = null;

  timeSlots = ['08:00', '08:30', '09:00', '09:30', '10:00'];
  appointments: Record<string, any> = {};
  reminders: any[] = [];

  showCalendar = true;
  showNotes = true;

  refresh(): void { console.log('Refresh clicked'); }
  toggleCalendar(): void { this.showCalendar = !this.showCalendar; }
  toggleNotes(): void { this.showNotes = !this.showNotes; }
}
