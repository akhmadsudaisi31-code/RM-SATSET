
import React, { useState, useEffect, useCallback } from 'react';
import { Patient, NewPatientData } from './types';
import { patientService } from './services/patientService';
import Dashboard from './components/Dashboard';
import PatientDetail from './components/PatientDetail';
import ChevronLeftIcon from './components/icons/ChevronLeftIcon';

const App: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPatients = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await patientService.getPatients();
      setPatients(data);
      setError(null);
    } catch (err) {
      setError('Gagal memuat data pasien.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const handleSelectPatient = (patient: Patient) => {
    setSelectedPatient(patient);
  };

  const handleDeselectPatient = () => {
    setSelectedPatient(null);
  };

  const handleAddPatient = async (newPatientData: NewPatientData) => {
    try {
      const newPatient = await patientService.addPatient(newPatientData);
      setPatients(prev => [...prev, newPatient].sort((a,b) => a.fullName.localeCompare(b.fullName)));
      return newPatient;
    } catch (err) {
      setError('Gagal menambahkan pasien baru.');
      console.error(err);
      return null;
    }
  };

  const handleAddVisit = async (patientId: string) => {
    try {
      const updatedPatient = await patientService.addVisit(patientId);
      if (updatedPatient) {
        setPatients(prev => prev.map(p => p.id === patientId ? updatedPatient : p));
        setSelectedPatient(updatedPatient);
      }
    } catch (err) {
      setError('Gagal mencatat kunjungan.');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-800 flex flex-col">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              {selectedPatient && (
                <button
                  onClick={handleDeselectPatient}
                  className="mr-2 p-2 rounded-full hover:bg-slate-100 transition-colors md:hidden"
                  aria-label="Kembali ke dashboard"
                >
                  <ChevronLeftIcon className="h-6 w-6 text-slate-600" />
                </button>
              )}
              <h1 className="text-2xl font-bold text-teal-600">
                RM S<span className="text-slate-700">At</span>S<span className="text-slate-700">ET</span>
              </h1>
            </div>
            <div className="hidden md:block">
                <span className="text-sm text-slate-500">Rekam Medis Satuan Setempat</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8 flex-grow">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-8">
          {/* Kolom Dashboard */}
          <div className={`${selectedPatient ? 'hidden md:block' : 'block'}`}>
            <Dashboard 
              patients={patients} 
              onSelectPatient={handleSelectPatient}
              onAddPatient={handleAddPatient} 
              isLoading={isLoading} 
            />
          </div>

          {/* Kolom Detail Pasien (Desktop) */}
          <div className="hidden md:block">
            {selectedPatient ? (
              <PatientDetail 
                patient={selectedPatient} 
                onAddVisit={handleAddVisit} 
                onBack={handleDeselectPatient} 
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-white rounded-lg shadow-lg">
                <div className="text-center text-slate-500 p-8">
                  <h3 className="text-lg font-medium">Pilih Pasien</h3>
                  <p>Pilih pasien dari daftar untuk melihat detailnya.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tampilan Detail Pasien (Mobile Overlay) */}
        <div
          className={`fixed inset-0 bg-slate-50 z-30 transition-transform duration-300 ease-in-out md:hidden ${
            selectedPatient ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {selectedPatient && (
            <div className="p-4 pt-20 h-full overflow-y-auto">
              <PatientDetail 
                patient={selectedPatient} 
                onAddVisit={handleAddVisit} 
                onBack={handleDeselectPatient} 
              />
            </div>
          )}
        </div>
      </main>
      
      <footer className="py-4 text-center text-sm text-slate-500 bg-slate-100 border-t">
        Copyright &copy; AKHMAD SUDAISI 2025
      </footer>
    </div>
  );
};

export default App;
