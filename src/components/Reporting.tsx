import React, { useState, useMemo } from 'react';
import { Patient } from '../types';
import CalendarDaysIcon from './icons/CalendarDaysIcon';
import UserPlusIcon from './icons/UserPlusIcon';

interface ReportingProps {
  patients: Patient[];
}

type ReportType = 'daily' | 'monthly' | 'yearly';

const Reporting: React.FC<ReportingProps> = ({ patients }) => {
  const [reportType, setReportType] = useState<ReportType>('daily');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const reportData = useMemo(() => {
    if (!selectedDate) {
      return { newRegistrations: 0, totalVisits: 0 };
    }

    const [year, month, day] = selectedDate.split('-').map(Number);

    let newRegistrations = 0;
    let totalVisits = 0;

    patients.forEach(patient => {
      const regDate = new Date(patient.registrationDate);
      if (reportType === 'daily' && regDate.getFullYear() === year && regDate.getMonth() + 1 === month && regDate.getDate() === day) {
        newRegistrations++;
      }
      if (reportType === 'monthly' && regDate.getFullYear() === year && regDate.getMonth() + 1 === month) {
        newRegistrations++;
      }
      if (reportType === 'yearly' && regDate.getFullYear() === year) {
        newRegistrations++;
      }

      patient.visits.forEach(visit => {
        const visitDate = new Date(visit);
        if (reportType === 'daily' && visitDate.getFullYear() === year && visitDate.getMonth() + 1 === month && visitDate.getDate() === day) {
          totalVisits++;
        }
        if (reportType === 'monthly' && visitDate.getFullYear() === year && visitDate.getMonth() + 1 === month) {
          totalVisits++;
        }
        if (reportType === 'yearly' && visitDate.getFullYear() === year) {
          totalVisits++;
        }
      });
    });

    return { newRegistrations, totalVisits };

  }, [patients, reportType, selectedDate]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };
  
  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const year = e.target.value;
    if (year.length === 4) {
      setSelectedDate(`${year}-01-01`);
    } else if (year.length < 4) {
      // Allow user to clear or type
      setSelectedDate(`${year}-01-01`); // This might be imperfect but allows typing
    }
  }

  const getLabel = () => {
    if (!selectedDate) return 'Pilih tanggal';
    const date = new Date(selectedDate);
    const adjustedDate = new Date(date.valueOf() + date.getTimezoneOffset() * 60 * 1000);

    switch (reportType) {
      case 'daily':
        return adjustedDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      case 'monthly':
        return adjustedDate.toLocaleDateString('id-ID', { year: 'numeric', month: 'long' });
      case 'yearly':
        return selectedDate.split('-')[0];
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md animate-fade-in">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Laporan Kunjungan & Pendaftaran</h2>
      
      <div className="mb-6 border-b border-slate-200">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
          {(['daily', 'monthly', 'yearly'] as ReportType[]).map(tab => (
            <button
              key={tab}
              onClick={() => setReportType(tab)}
              className={`${
                reportType === tab
                  ? 'border-teal-500 text-teal-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              } whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              {tab === 'daily' ? 'Harian' : tab === 'monthly' ? 'Bulanan' : 'Tahunan'}
            </button>
          ))}
        </nav>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <label htmlFor="report-date" className="text-sm font-medium text-slate-600 block mb-1">Pilih Periode</label>
           {reportType === 'daily' && (
                <input
                    type="date"
                    id="report-date"
                    value={selectedDate}
                    onChange={handleDateChange}
                    className="border-slate-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                />
            )}
            {reportType === 'monthly' && (
                <input
                    type="month"
                    id="report-date"
                    value={selectedDate.substring(0, 7)}
                    onChange={handleDateChange}
                    className="border-slate-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                />
            )}
            {reportType === 'yearly' && (
                <input
                    type="number"
                    placeholder="YYYY"
                    id="report-date"
                    value={selectedDate.split('-')[0]}
                    onChange={handleYearChange}
                    className="border-slate-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 w-28"
                    min="2000"
                    max="2100"
                />
            )}
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500">Laporan untuk periode:</p>
          <p className="font-semibold text-lg text-slate-700">{getLabel()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-teal-50 p-5 rounded-lg border border-teal-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-teal-800 uppercase">Pasien Baru</p>
              <p className="text-3xl font-bold text-teal-600 mt-1">{reportData.newRegistrations}</p>
            </div>
            <div className="bg-teal-500 p-3 rounded-full text-white">
              <UserPlusIcon className="h-6 w-6"/>
            </div>
          </div>
        </div>
        
        <div className="bg-sky-50 p-5 rounded-lg border border-sky-200">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-sky-800 uppercase">Total Kunjungan</p>
              <p className="text-3xl font-bold text-sky-600 mt-1">{reportData.totalVisits}</p>
            </div>
            <div className="bg-sky-500 p-3 rounded-full text-white">
              <CalendarDaysIcon className="h-6 w-6"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reporting;
