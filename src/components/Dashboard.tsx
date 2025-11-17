import React, { useState, useMemo } from 'react';
import { Patient, NewPatientData } from '../types';
import NewPatientForm from './NewPatientForm';
import Reporting from './Reporting';
import MagnifyingGlassIcon from './icons/MagnifyingGlassIcon';
import IdentificationIcon from './icons/IdentificationIcon';
import MapPinIcon from './icons/MapPinIcon';
import UserPlusIcon from './icons/UserPlusIcon';
import ChartBarIcon from './icons/ChartBarIcon';
import UsersIcon from './icons/UsersIcon';

interface DashboardProps {
  patients: Patient[];
  onSelectPatient: (patient: Patient) => void;
  onAddPatient: (newPatient: NewPatientData) => Promise<Patient | null>;
  isLoading: boolean;
}

const PatientCard: React.FC<{ patient: Patient; onSelect: () => void }> = ({ patient, onSelect }) => (
    <div
      onClick={onSelect}
      className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg hover:ring-2 hover:ring-teal-500 transition-all duration-200 cursor-pointer"
    >
      <h3 className="font-bold text-lg text-slate-800 truncate">{patient.category} {patient.fullName}</h3>
      <div className="mt-2 space-y-2 text-sm text-slate-500">
        <div className="flex items-center">
          <IdentificationIcon className="h-4 w-4 mr-2 text-slate-400" />
          <span>RM: {patient.id}</span>
        </div>
        <div className="flex items-start">
          <MapPinIcon className="h-4 w-4 mr-2 text-slate-400 flex-shrink-0 mt-0.5" />
          <span className="truncate">{patient.address}</span>
        </div>
      </div>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ patients, onSelectPatient, onAddPatient, isLoading }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'patients' | 'reports'>('patients');

  const filteredPatients = useMemo(() => {
    if (!searchTerm) return patients;
    const lowercasedTerm = searchTerm.toLowerCase();
    return patients.filter(p =>
      `${p.category} ${p.fullName}`.toLowerCase().includes(lowercasedTerm) ||
      p.id.toLowerCase().includes(lowercasedTerm) ||
      p.address.toLowerCase().includes(lowercasedTerm)
    );
  }, [patients, searchTerm]);

  return (
    <div>
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="relative flex-grow">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari Pasien (Nama, No. RM, Alamat)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
              disabled={activeTab === 'reports'}
            />
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center justify-center gap-2 bg-teal-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-teal-700 transition-colors shadow"
          >
            <UserPlusIcon className="h-5 w-5" />
            <span>Pasien Baru</span>
          </button>
        </div>
      </div>
      
      {isFormOpen && 
        <NewPatientForm 
          onAddPatient={onAddPatient}
          onClose={() => setIsFormOpen(false)}
          onSuccess={(patient) => {
            setIsFormOpen(false);
            onSelectPatient(patient);
          }}
        />
      }

      <div className="mb-6 border-b border-slate-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          <button
            onClick={() => setActiveTab('patients')}
            className={`${
              activeTab === 'patients'
                ? 'border-teal-500 text-teal-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            } flex items-center gap-2 whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
          >
            <UsersIcon className="h-5 w-5" />
            Daftar Pasien
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`${
              activeTab === 'reports'
                ? 'border-teal-500 text-teal-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            } flex items-center gap-2 whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
          >
            <ChartBarIcon className="h-5 w-5" />
            Laporan
          </button>
        </nav>
      </div>

      {activeTab === 'patients' && (
        isLoading ? (
          <div className="text-center text-slate-500">Memuat data pasien...</div>
        ) : filteredPatients.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
            {filteredPatients.map(patient => (
              <PatientCard key={patient.id} patient={patient} onSelect={() => onSelectPatient(patient)} />
            ))}
          </div>
        ) : (
          <div className="text-center bg-white p-8 rounded-lg shadow-md animate-fade-in">
            <h3 className="text-lg font-medium text-slate-700">Tidak ada pasien ditemukan</h3>
            <p className="text-slate-500 mt-2">Coba kata kunci lain atau daftarkan pasien baru.</p>
          </div>
        )
      )}

      {activeTab === 'reports' && (
        <Reporting patients={patients} />
      )}
    </div>
  );
};

export default Dashboard;
