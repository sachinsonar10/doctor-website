import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CLINIC_DETAILS, DOCTOR_PROFILE } from '../config/clinic.config';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  applyClinicMetadata(): void {
    const doctor = DOCTOR_PROFILE;
    const clinic = CLINIC_DETAILS;
    const pageTitle = `${doctor.name} | ${doctor.specialty} · ${clinic.name}`;
    const description =
      `Meet ${doctor.name} at ${clinic.name} in ${clinic.city}. Explore ${doctor.specialty.toLowerCase()} care and request a visit. Sample clinic profile; details must be verified before publishing.`;

    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: doctor.portraitUrl });

    const script =
      this.document.getElementById('local-business-jsonld') ??
      this.document.createElement('script');
    script.id = 'local-business-jsonld';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(this.buildClinicSchema());
    if (!script.parentNode) this.document.head.appendChild(script);
  }

  private buildClinicSchema(): Record<string, unknown> {
    const clinic = CLINIC_DETAILS;
    const doctor = DOCTOR_PROFILE;

    return {
      '@context': 'https://schema.org',
      '@type': 'MedicalClinic',
      name: clinic.name,
      description: `${clinic.tagline} Sample clinic profile; verify all details before publishing.`,
      url: this.document.location?.origin ?? 'https://example.com',
      image: doctor.portraitUrl,
      telephone: clinic.phoneLink,
      email: clinic.email,
      medicalSpecialty: 'PrimaryCare',
      priceRange: `${clinic.currency} ${clinic.consultationFee}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: clinic.address,
        addressLocality: clinic.city,
        addressRegion: clinic.region,
        postalCode: clinic.postalCode,
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: clinic.latitude,
        longitude: clinic.longitude,
      },
      openingHoursSpecification: clinic.hours.flatMap((day) =>
        day.sessions.map((session) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: `https://schema.org/${day.day}`,
          opens: session.open,
          closes: session.close,
        })),
      ),
    };
  }
}
