import { Patient, NewPatientData } from '../types';

let patients: Patient[] = [
  {
    id: '18060',
    fullName: 'Budi Santoso',
    category: 'Tuan',
    ageYears: 34,
    ageMonths: 0,
    address: 'Jl. Merdeka No. 17, Jakarta',
    registrationDate: '2023-05-10T10:00:00Z',
    visits: ['2023-05-10T10:00:00Z', '2023-08-15T14:30:00Z', '2024-01-20T09:00:00Z'],
  },
  {
    id: '18061',
    fullName: 'Citra Lestari',
    category: 'Nyonya',
    ageYears: 28,
    ageMonths: 6,
    address: 'Jl. Pahlawan No. 45, Surabaya',
    registrationDate: '2023-06-22T11:30:00Z',
    visits: ['2023-06-22T11:30:00Z', '2024-03-12T16:00:00Z'],
  },
  {
    id: '18062',
    fullName: 'Dewi Anggraini',
    category: 'Nyonya',
    ageYears: 45,
    ageMonths: 3,
    address: 'Komp. Griya Indah Blok C2, Bandung',
    registrationDate: '2024-01-15T08:45:00Z',
    visits: ['2024-01-15T08:45:00Z', '2024-02-01T11:00:00Z', new Date().toISOString()],
  },
  {
    id: '18063',
    fullName: 'Ahmad Fauzi',
    category: 'Tuan',
    ageYears: 52,
    ageMonths: 0,
    address: 'Jl. Gajah Mada No. 101, Semarang',
    registrationDate: new Date().toISOString(),
    visits: [new Date().toISOString()],
  },
  {
    id: '18064',
    fullName: 'Bima Saputra',
    category: 'Anak',
    ageYears: 8,
    ageMonths: 2,
    address: 'Jl. Cendrawasih No. 1, Jakarta',
    registrationDate: '2024-04-10T09:00:00Z',
    visits: ['2024-04-10T09:00:00Z'],
  },
];

const generateRMNumber = (): string => {
  // Jika tidak ada pasien, mulai dari 18060
  if (patients.length === 0) {
    return '18060';
  }
  
  // Cari ID tertinggi yang ada (sebagai angka)
  const maxId = Math.max(...patients.map(p => parseInt(p.id, 10)));
  
  // Nomor RM baru adalah ID tertinggi + 1
  return (maxId + 1).toString();
};

// Simulate API latency
const delay = <T,>(data: T, ms = 300): Promise<T> => 
  new Promise(resolve => setTimeout(() => resolve(data), ms));

export const patientService = {
  getPatients: async (): Promise<Patient[]> => {
    return delay([...patients]);
  },

  addPatient: async (newPatient: NewPatientData): Promise<Patient> => {
    const registrationDate = new Date().toISOString();
    const patient: Patient = {
      ...newPatient,
      id: generateRMNumber(),
      registrationDate: registrationDate,
      visits: [registrationDate],
    };
    patients.push(patient);
    return delay(patient);
  },

  addVisit: async (patientId: string): Promise<Patient | undefined> => {
    const patientIndex = patients.findIndex(p => p.id === patientId);
    if (patientIndex > -1) {
      const updatedPatient = { ...patients[patientIndex] };
      updatedPatient.visits.push(new Date().toISOString());
      patients[patientIndex] = updatedPatient;
      return delay(updatedPatient);
    }
    return delay(undefined);
  },
};
