import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { LANGUAGE_OPTIONS, LanguageCode, TRANSLATIONS, isLanguageCode } from '../config/translations.config';

const LANGUAGE_STORAGE_KEY = 'wellnest.language';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly document = inject(DOCUMENT);
  readonly language = signal<LanguageCode>(this.loadLanguage());

  constructor() {
    this.updateDocumentLanguage();
  }

  get locale(): string {
    return LANGUAGE_OPTIONS.find((language) => language.code === this.language())?.locale ?? 'en-IN';
  }

  translate(source: string): string {
    return TRANSLATIONS[this.language()][source] ?? source;
  }

  setLanguage(language: LanguageCode): void {
    this.language.set(language);
    this.document.documentElement.lang = this.locale;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    }
  }

  private loadLanguage(): LanguageCode {
    if (typeof localStorage === 'undefined') return 'en';
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return stored && isLanguageCode(stored) ? stored : 'en';
  }

  private updateDocumentLanguage(): void {
    this.document.documentElement.lang = this.locale;
  }
}
