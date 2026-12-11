import { Injectable } from '@angular/core';
import { CLINIC_DETAILS } from '../config/clinic.config';
import { AppointmentRequest, BookingRequestResult, ClinicSession } from '../models/clinic.models';

export interface AvailableDate {
  value: string;
  label: string;
}

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private readonly bookedSlots = new Set<string>();

  getAvailableDates(
    daysAhead = 35,
    limit = 12,
    from = new Date(),
    locale = 'en-IN',
  ): AvailableDate[] {
    const dates: AvailableDate[] = [];

    for (let offset = 0; offset <= daysAhead && dates.length < limit; offset += 1) {
      const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + offset);
      if (this.getSessionsForDate(date).length === 0) continue;

      const value = this.toDateValue(date);
      if (this.getAvailableSlots(value, from).length === 0) continue;
      const label = new Intl.DateTimeFormat(locale, {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      }).format(date);
      dates.push({ value, label });
    }

    return dates;
  }

  getAvailableSlots(dateValue: string, now = new Date()): string[] {
    const date = this.parseDate(dateValue);
    if (!date) return [];

    if (dateValue < this.toDateValue(now)) return [];
    const isToday = this.toDateValue(now) === dateValue;
    const slots: string[] = [];

    for (const session of this.getSessionsForDate(date)) {
      const start = this.toMinutes(session.open);
      const end = this.toMinutes(session.close);
      for (let minute = start; minute + 30 <= end; minute += 30) {
        const slot = this.toTime(minute);
        const isPast = isToday && minute <= now.getHours() * 60 + now.getMinutes();
        if (!isPast && !this.bookedSlots.has(this.slotKey(dateValue, slot))) {
          slots.push(slot);
        }
      }
    }

    return slots;
  }

  createRequest(request: AppointmentRequest): BookingRequestResult | null {
    const key = this.slotKey(request.appointmentDate, request.appointmentTime);
    if (!this.getAvailableSlots(request.appointmentDate).includes(request.appointmentTime)) {
      return null;
    }

    this.bookedSlots.add(key);
    const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
    const reference = `REQ-${Date.now().toString(36).toUpperCase()}-${suffix}`;
    return { reference, request };
  }

  private getSessionsForDate(date: Date): ClinicSession[] {
    return CLINIC_DETAILS.hours[date.getDay()]?.sessions ?? [];
  }

  private parseDate(value: string): Date | null {
    const parts = value.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;

    const [year, month, day] = parts;
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
      return null;
    }
    return date;
  }

  private toDateValue(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private toMinutes(time: string): number {
    const [hour, minute] = time.split(':').map(Number);
    return hour * 60 + minute;
  }

  private toTime(minutes: number): string {
    const hour = Math.floor(minutes / 60);
    const minute = minutes % 60;
    return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  }

  private slotKey(date: string, time: string): string {
    return `${date}T${time}`;
  }
}
