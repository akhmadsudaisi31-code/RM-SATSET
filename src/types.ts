
export type PatientCategory = 'Tuan' | 'Nyonya' | 'Nona' | 'Anak' | 'Bayi' | 'Saudara';

export interface Patient {
  id: string; // Unique RM number
  fullName: string;
  ageYears: number;
  ageMonths: number;
  address: string;
  registrationDate: string; // ISO 8601 format
  visits: string[]; // Array of ISO 8601 date strings
  category: PatientCategory;
}

export interface NewPatientData {
  fullName: string;
  ageYears: number;
  ageMonths: number;
  address: string;
  category: PatientCategory;
}
