
import React, { useState } from 'react';
import { NewPatientData, Patient, PatientCategory } from '../types';

interface NewPatientFormProps {
  onAddPatient: (newPatient: NewPatientData) => Promise<Patient | null>;
  onClose: () => void;
  onSuccess: (patient: Patient) => void;
}

const NewPatientForm: React.FC<NewPatientFormProps> = ({ onAddPatient, onClose, onSuccess }) => {
  const [fullName, setFullName] = useState('');
  const [ageYears, setAgeYears] = useState('');
  const [ageMonths, setAgeMonths] = useState('');
  const [address, setAddress] = useState('');
  const [category, setCategory] = useState<PatientCategory>('Tuan');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!fullName || !address || !category) {
      setError('Nama Lengkap, Kategori, dan Alamat wajib diisi.');
      return;
    }
    
    if (!ageYears && !ageMonths) {
      setError('Mohon isi setidaknya salah satu kolom umur (Tahun atau Bulan).');
      return;
    }

    setError('');
    setIsSubmitting(true);

    const initialYears = parseInt(ageYears, 10) || 0;
    const totalMonths = parseInt(ageMonths, 10) || 0;

    const additionalYearsFromMonths = Math.floor(totalMonths / 12);
    const finalMonths = totalMonths % 12;
    const finalYears = initialYears + additionalYearsFromMonths;

    const newPatientData: NewPatientData = {
      fullName,
      ageYears: finalYears,
      ageMonths: finalMonths,
      address,
      category,
    };
    
    const result = await onAddPatient(newPatientData);
    setIsSubmitting(false);

    if (result) {
        onSuccess(result);
    } else {
        setError('Gagal menyimpan data pasien. Coba lagi nanti.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-30 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md relative" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-2 right-2 p-1 rounded-full text-slate-400 hover:bg-slate-100">&times;</button>
        <h2 className="text-xl font-bold mb-4 text-slate-800">Pendaftaran Pasien Baru</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-slate-700">Kategori</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as PatientCategory)}
              className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              required
            >
              <option value="Tuan">Tuan</option>
              <option value="Nyonya">Nyonya</option>
              <option value="Nona">Nona</option>
              <option value="Anak">Anak</option>
              <option value="Bayi">Bayi</option>
              <option value="Saudara">Saudara</option>
            </select>
          </div>
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">Nama Lengkap</label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Umur</label>
            <div className="mt-1 flex gap-4">
              <div className="flex-1">
                <label htmlFor="ageYears" className="sr-only">Tahun</label>
                <input
                  id="ageYears"
                  type="number"
                  value={ageYears}
                  onChange={(e) => setAgeYears(e.target.value)}
                  className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                  placeholder="Tahun"
                  min="0"
                />
              </div>
              <div className="flex-1">
                <label htmlFor="ageMonths" className="sr-only">Bulan</label>
                <input
                  id="ageMonths"
                  type="number"
                  value={ageMonths}
                  onChange={(e) => setAgeMonths(e.target.value)}
                  className="block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                  placeholder="Bulan"
                  min="0"
                />
              </div>
            </div>
          </div>
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-slate-700">Alamat Lengkap</label>
            <textarea
              id="address"
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
              required
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-teal-300"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan Pasien'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewPatientForm;
