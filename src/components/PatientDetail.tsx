
import React, { useState } from 'react';
import { Patient } from '../types';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import CalendarDaysIcon from './icons/CalendarDaysIcon';

interface PatientDetailProps {
  patient: Patient;
  onAddVisit: (patientId: string) => void;
  onBack: () => void;
}

const PatientDetail: React.FC<PatientDetailProps> = ({ patient, onAddVisit, onBack }) => {
  const [isAddingVisit, setIsAddingVisit] = useState(false);

  const handleAddVisit = async () => {
    setIsAddingVisit(true);
    await onAddVisit(patient.id);
    setIsAddingVisit(false);
  };
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  const getAgeString = (years: number, months: number) => {
    const yearText = years > 0 ? `${years} tahun` : '';
    const monthText = months > 0 ? `${months} bulan` : '';
    
    if (yearText && monthText) {
      return `${yearText} ${monthText}`;
    }
    if (!yearText && !monthText) {
        return '0 bulan';
    }
    return yearText || monthText;
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg animate-fade-in h-full flex flex-col">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="mr-4 p-2 rounded-full hover:bg-slate-100 transition-colors hidden md:block">
          <ChevronLeftIcon className="h-6 w-6 text-slate-600"/>
        </button>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{patient.category} {patient.fullName}</h2>
          <p className="text-slate-500">No. RM: {patient.id}</p>
        </div>
      </div>
      
      <div className="space-y-4 mb-6">
        <div>
          <h4 className="text-sm font-semibold text-slate-500 uppercase">Umur</h4>
          <p className="text-lg text-slate-700">{getAgeString(patient.ageYears, patient.ageMonths)}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-500 uppercase">Alamat</h4>
          <p className="text-lg text-slate-700">{patient.address}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-slate-500 uppercase">Tanggal Pendaftaran</h4>
          <p className="text-lg text-slate-700">{formatDate(patient.registrationDate)}</p>
        </div>
      </div>

      <div className="flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Riwayat Kunjungan</h3>
        <div className="flex-grow overflow-y-auto pr-2 -mr-2">
          {patient.visits.length > 0 ? (
            <ul className="space-y-3">
              {[...patient.visits].reverse().map((visit, index) => (
                <li key={index} className="flex items-center p-3 bg-slate-50 rounded-md">
                  <CalendarDaysIcon className="h-5 w-5 mr-3 text-teal-600" />
                  <span className="text-slate-700 font-medium">{formatDate(visit)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500 text-center py-4">Belum ada riwayat kunjungan.</p>
          )}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t">
        <button
          onClick={handleAddVisit}
          disabled={isAddingVisit}
          className="w-full flex items-center justify-center gap-2 bg-teal-600 text-white font-semibold px-4 py-3 rounded-md hover:bg-teal-700 transition-colors shadow disabled:bg-teal-400"
        >
          <CalendarDaysIcon className="h-5 w-5" />
          <span>{isAddingVisit ? 'Mencatat...' : 'Catat Kunjungan Hari Ini'}</span>
        </button>
      </div>
    </div>
  );
};

export default PatientDetail;
