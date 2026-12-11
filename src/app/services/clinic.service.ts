import { Injectable } from '@angular/core';
import { CLINIC_DETAILS, MEDICAL_SERVICES } from '../config/clinic.config';
import { ClinicDetails, MedicalService } from '../models/clinic.models';

@Injectable({ providedIn: 'root' })
export class ClinicService {
  getDetails(): ClinicDetails {
    return CLINIC_DETAILS;
  }

  getServices(): MedicalService[] {
    return MEDICAL_SERVICES;
  }

  getAddress(): string {
    const clinic = this.getDetails();
    return `${clinic.address}, ${clinic.city}, ${clinic.region} ${clinic.postalCode}`;
  }

  getTodayStatus(now = new Date()): { isOpen: boolean; message: string } {
    const today = this.getDetails().hours[now.getDay()];
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    if (!today || today.sessions.length === 0) {
      return { isOpen: false, message: 'Closed today' };
    }

    const isOpen = today.sessions.some((session) => {
      const [openHour, openMinute] = session.open.split(':').map(Number);
      const [closeHour, closeMinute] = session.close.split(':').map(Number);
      const openMinutes = openHour * 60 + openMinute;
      const closeMinutes = closeHour * 60 + closeMinute;
      return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
    });

    return { isOpen, message: isOpen ? 'Open now' : 'Closed right now' };
  }
}
