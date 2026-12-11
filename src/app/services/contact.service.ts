import { Injectable } from '@angular/core';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  submitMessage(_message: ContactMessage): void {
    // Replace this demo boundary with an API call when a contact backend is available.
  }
}
