import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Appointment } from '../models/appointment';

@Component({
  selector: 'app-appointment-list',
  imports: [FormsModule, DatePipe],
  templateUrl: './appointment-list.component.html',
  styleUrl: './appointment-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppointmentListComponent implements OnInit {
  private readonly storageKey = 'appointments';

  readonly appointments = signal<Appointment[]>([]);
  readonly newAppointmentTitle = signal('');
  readonly newAppointmentDate = signal('');

  ngOnInit(): void {
    const saved = localStorage.getItem(this.storageKey);
    this.appointments.set(saved ? JSON.parse(saved) : []);
  }

  addAppointment(): void {
    const title = this.newAppointmentTitle().trim();
    const date = this.newAppointmentDate();
    if (!title || !date) return;

    const appointment: Appointment = {
      id: Date.now(),
      title,
      date: new Date(date),
    };

    this.appointments.update((appointments) => [...appointments, appointment]);
    this.newAppointmentTitle.set('');
    this.newAppointmentDate.set('');
    this.persist();
  }

  deleteAppointment(id: number): void {
    this.appointments.update((appointments) =>
      appointments.filter((appointment) => appointment.id !== id)
    );
    this.persist();
  }

  private persist(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.appointments()));
  }
}
