export interface DoctorProfile {
  name: string;
  credentials: string;
  specialty: string;
  introduction: string;
  experienceYears: number;
  patientsSupported: number;
  rating: number;
  registration: string;
  affiliations: string[];
  achievements: string[];
  portraitUrl: string;
}

export interface ClinicSession {
  open: string;
  close: string;
}

export interface ClinicDay {
  day: string;
  sessions: ClinicSession[];
}

export interface ClinicDetails {
  name: string;
  tagline: string;
  address: string;
  landmark: string;
  city: string;
  region: string;
  postalCode: string;
  phone: string;
  phoneLink: string;
  email: string;
  whatsappNumber: string;
  consultationFee: number;
  currency: string;
  latitude: number;
  longitude: number;
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
  socialLinks: { name: string; url: string }[];
  hours: ClinicDay[];
}

export interface MedicalService {
  name: string;
  description: string;
  icon: string;
}

export interface AppointmentRequest {
  fullName: string;
  mobile: string;
  email: string;
  consultationType: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
}

export interface BookingRequestResult {
  reference: string;
  request: AppointmentRequest;
}
