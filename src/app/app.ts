import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { AppointmentService, AvailableDate } from './services/appointment.service';
import { ClinicService } from './services/clinic.service';
import { ContactService } from './services/contact.service';
import { DoctorService } from './services/doctor.service';
import { SeoService } from './services/seo.service';
import { TranslationService } from './services/translation.service';
import { BookingRequestResult } from './models/clinic.models';
import { CountUpDirective } from './shared/count-up.directive';
import { RevealDirective } from './shared/reveal.directive';
import { LANGUAGE_OPTIONS, LanguageCode, isLanguageCode } from './config/translations.config';

@Component({
  imports: [ReactiveFormsModule, RevealDirective, CountUpDirective],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly formBuilder = inject(FormBuilder).nonNullable;
  readonly doctor = inject(DoctorService).getProfile();
  readonly clinic = inject(ClinicService).getDetails();
  readonly services = inject(ClinicService).getServices();
  readonly clinicService = inject(ClinicService);
  readonly appointmentService = inject(AppointmentService);
  private readonly seoService = inject(SeoService);
  private readonly contactService = inject(ContactService);
  readonly translationService = inject(TranslationService);
  readonly languages = LANGUAGE_OPTIONS;

  readonly mapEmbedUrl: SafeResourceUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    this.clinic.mapEmbedUrl,
  );
  readonly faqs = [
    {
      question: 'How do I book an appointment?',
      answer:
        'Choose an available date and time in the booking form. In this demo, your request is stored only in this browser session; the clinic has not received or confirmed it.',
    },
    {
      question: 'What are the clinic timings?',
      answer:
        'The weekly schedule is shown below. Today’s open or closed status is calculated from the configured hours and your device’s local time.',
    },
    {
      question: 'Where is the clinic located?',
      answer:
        'The Wellnest Clinic is listed at Suite 204, 14 Park Avenue, Bengaluru. This is sample information: verify the address and map pin before publishing.',
    },
    {
      question: 'Do you accept walk-in patients?',
      answer:
        'Walk-in availability can change during the day. Please call the clinic using its verified phone number before visiting.',
    },
    {
      question: 'What should I bring to my consultation?',
      answer:
        'Bring a photo ID, any relevant previous reports, your current medication list and insurance details if applicable.',
    },
    {
      question: 'How can I reschedule an appointment?',
      answer:
        'Contact the clinic directly with your booking reference. Online rescheduling will be available once a clinic booking system is connected.',
    },
  ];
  readonly dateInputMin = this.availableDates[0]?.value ?? '';
  readonly appointmentForm = this.formBuilder.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    mobile: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s()-]{8,18}$/)]],
    email: ['', Validators.email],
    consultationType: ['Initial consultation', Validators.required],
    appointmentDate: [this.dateInputMin, Validators.required],
    appointmentTime: ['', Validators.required],
    reason: [''],
  });
  readonly contactForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  mobileMenuOpen = false;
  faqOpenIndex = 0;
  bookingResult: BookingRequestResult | null = null;
  bookingError = '';
  contactNotice = '';
  privacyOpen = false;
  termsOpen = false;

  ngOnInit(): void {
    this.seoService.applyClinicMetadata();
    this.appointmentForm.controls.appointmentDate.valueChanges.subscribe(() => {
      this.appointmentForm.controls.appointmentTime.setValue('');
      this.bookingResult = null;
      this.bookingError = '';
    });
  }

  get availableSlots(): string[] {
    return this.appointmentService.getAvailableSlots(
      this.appointmentForm.controls.appointmentDate.value,
    );
  }

  get availableDates(): AvailableDate[] {
    return this.appointmentService.getAvailableDates(35, 12, new Date(), this.translationService.locale);
  }

  get currentLanguage(): LanguageCode {
    return this.translationService.language();
  }

  translate(source: string): string {
    return this.translationService.translate(source);
  }

  changeLanguage(value: string): void {
    if (!isLanguageCode(value)) {
      throw new Error(`Unsupported language selection: ${value}`);
    }
    this.translationService.setLanguage(value);
  }

  get clinicAddress(): string {
    return this.clinicService.getAddress();
  }

  get todayStatus(): { isOpen: boolean; message: string } {
    return this.clinicService.getTodayStatus();
  }

  get todayDay(): string {
    return new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
  }

  get whatsappShareUrl(): string {
    const result = this.bookingResult;
    if (!result) return '';
    const message = [
      `${this.translate('Hello, I submitted an appointment request at')} ${this.clinic.name}.`,
      `${this.translate('Reference:')} ${result.reference}`,
      `${this.translate('Preferred date:')} ${result.request.appointmentDate}`,
      `${this.translate('Preferred time:')} ${this.formatTime(result.request.appointmentTime)}`,
      this.translate('Please contact me to confirm availability.'),
    ].join('\n');
    return `https://wa.me/${this.clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  get whatsappContactUrl(): string {
    const message = `${this.translate('Hello, I have a question for')} ${this.clinic.name}.`;
    return `https://wa.me/${this.clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  toggleMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMenu(): void {
    this.mobileMenuOpen = false;
  }

  translateStatus(message: string): string {
    return this.translate(message);
  }

  chooseSlot(slot: string): void {
    this.appointmentForm.controls.appointmentTime.setValue(slot);
    this.appointmentForm.controls.appointmentTime.markAsTouched();
    this.bookingError = '';
    this.bookingResult = null;
  }

  startAnotherRequest(): void {
    this.bookingResult = null;
    const selectedDate = this.appointmentForm.controls.appointmentDate.value;
    if (!this.availableDates.some((date) => date.value === selectedDate)) {
      this.appointmentForm.controls.appointmentDate.setValue(this.availableDates[0]?.value ?? '');
    }
  }

  submitAppointment(): void {
    this.bookingError = '';
    this.bookingResult = null;

    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      return;
    }

    const result = this.appointmentService.createRequest(this.appointmentForm.getRawValue());
    if (!result) {
      this.bookingError = this.translate('That time was just requested. Please choose another available slot.');
      this.appointmentForm.controls.appointmentTime.setValue('');
      return;
    }

    this.bookingResult = result;
  }

  submitContact(): void {
    this.contactNotice = '';
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.contactService.submitMessage(this.contactForm.getRawValue());
    this.contactNotice = this.translate(
      'This demo form is ready to connect to a clinic inbox. Your message has not been sent.',
    );
    this.contactForm.reset();
  }

  formatTime(value: string): string {
    const [hour, minute] = value.split(':').map(Number);
    return new Intl.DateTimeFormat(this.translationService.locale, {
      hour: 'numeric',
      minute: minute === 0 ? undefined : '2-digit',
      hour12: true,
    }).format(new Date(2020, 0, 1, hour, minute));
  }

  formatSession(open: string, close: string): string {
    return `${this.formatTime(open)} – ${this.formatTime(close)}`;
  }

  trackDate(_index: number, date: AvailableDate): string {
    return date.value;
  }
}
