import { ClinicDetails, DoctorProfile, MedicalService } from '../models/clinic.models';

export const DOCTOR_PROFILE: DoctorProfile = {
  name: 'Dr. Ananya Mehta',
  credentials: 'MBBS, MD (Internal Medicine)',
  specialty: 'Internal Medicine',
  introduction:
    'Thoughtful, evidence-led care for every stage of adult life — built around listening first and making a plan that feels right for you.',
  experienceYears: 12,
  patientsSupported: 8200,
  rating: 4.9,
  registration: 'Registration details to be added',
  affiliations: ['Parkview Medical Centre', 'Indian Medical Association'],
  achievements: ['12+ years in clinical practice', 'Community health education'],
  portraitUrl:
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1100&q=85',
};

export const CLINIC_DETAILS: ClinicDetails = {
  name: 'The Wellnest Clinic',
  tagline: 'A calmer kind of healthcare.',
  address: 'Suite 204, 14 Park Avenue',
  landmark: 'Near Central Park',
  city: 'Bengaluru',
  region: 'Karnataka',
  postalCode: '560001',
  phone: '+91 00000 00000',
  phoneLink: '+910000000000',
  email: 'hello@example.com',
  whatsappNumber: '910000000000',
  consultationFee: 800,
  currency: 'INR',
  latitude: 12.9716,
  longitude: 77.5946,
  mapEmbedUrl:
    'https://maps.google.com/maps?q=12.9716,77.5946&z=15&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=12.9716%2C77.5946',
  socialLinks: [
    { name: 'Instagram', url: 'https://instagram.com/' },
    { name: 'Facebook', url: 'https://facebook.com/' },
    { name: 'LinkedIn', url: 'https://linkedin.com/' },
  ],
  hours: [
    { day: 'Sunday', sessions: [] },
    { day: 'Monday', sessions: [{ open: '09:00', close: '13:00' }, { open: '16:00', close: '19:00' }] },
    { day: 'Tuesday', sessions: [{ open: '09:00', close: '13:00' }, { open: '16:00', close: '19:00' }] },
    { day: 'Wednesday', sessions: [{ open: '09:00', close: '13:00' }] },
    { day: 'Thursday', sessions: [{ open: '09:00', close: '13:00' }, { open: '16:00', close: '19:00' }] },
    { day: 'Friday', sessions: [{ open: '09:00', close: '13:00' }, { open: '16:00', close: '19:00' }] },
    { day: 'Saturday', sessions: [{ open: '09:00', close: '13:00' }] },
  ],
};

export const MEDICAL_SERVICES: MedicalService[] = [
  {
    name: 'Preventive health',
    description: 'Personalised check-ups and practical guidance to help you stay well, not just get well.',
    icon: 'spark',
  },
  {
    name: 'Everyday health',
    description: 'Attentive diagnosis and care for common illnesses, infections and everyday concerns.',
    icon: 'heart',
  },
  {
    name: 'Long-term conditions',
    description: 'Ongoing support for diabetes, blood pressure, thyroid health and more.',
    icon: 'pulse',
  },
  {
    name: 'Women’s wellness',
    description: 'Respectful, comprehensive primary care through every chapter of adult life.',
    icon: 'flower',
  },
  {
    name: 'Lifestyle & nutrition',
    description: 'Sustainable, evidence-based support for nutrition, sleep and healthy habits.',
    icon: 'leaf',
  },
  {
    name: 'Health screenings',
    description: 'Age-appropriate screening plans and a clear explanation of your results.',
    icon: 'clipboard',
  },
];
