import { Injectable } from '@angular/core';
import { DOCTOR_PROFILE } from '../config/clinic.config';
import { DoctorProfile } from '../models/clinic.models';

@Injectable({ providedIn: 'root' })
export class DoctorService {
  getProfile(): DoctorProfile {
    return DOCTOR_PROFILE;
  }
}
