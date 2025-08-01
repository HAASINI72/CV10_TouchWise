
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UsersIcon, PhoneIcon } from './Icons';
import { useTranslation } from '../hooks/useTranslation';

export default function EmergencyContactModal() {
  const { setEmergencyContacts } = useAuth();
  const { t } = useTranslation();
  const [contact1, setContact1] = useState('');
  const [contact2, setContact2] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!contact1.trim() || !contact2.trim()) {
      setError(t('emergencyModal_error_enterBoth'));
      return;
    }
    if (!/^\d+$/.test(contact1.replace(/[-()\s]/g, '')) || !/^\d+$/.test(contact2.replace(/[-()\s]/g, ''))) {
        setError(t('emergencyModal_error_validNumbers'));
        return;
    }
    setError('');
    setEmergencyContacts([contact1, contact2]);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg text-center animate-slide-in-up">
        <UsersIcon className="h-16 w-16 text-sky-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-sky-900">{t('emergencyModal_title')}</h2>
        <p className="text-lg text-slate-600 mt-2 mb-6">
          {t('emergencyModal_description')}
        </p>
        
        <form onSubmit={(e) => { e.preventDefault(); handleSave(); }} className="space-y-4">
            <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <PhoneIcon className="h-6 w-6 text-slate-400" />
                </div>
                <input
                    type="tel"
                    value={contact1}
                    onChange={(e) => setContact1(e.target.value)}
                    placeholder={t('emergencyModal_contact1_placeholder')}
                    required
                    className="w-full rounded-lg border-2 border-slate-200 bg-white p-4 pl-12 text-lg text-slate-800 placeholder-slate-500 focus:border-sky-500 focus:ring-sky-500"
                    aria-label={t('emergencyModal_contact1_placeholder')}
                />
            </div>
            <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <PhoneIcon className="h-6 w-6 text-slate-400" />
                </div>
                 <input
                    type="tel"
                    value={contact2}
                    onChange={(e) => setContact2(e.target.value)}
                    placeholder={t('emergencyModal_contact2_placeholder')}
                    required
                    className="w-full rounded-lg border-2 border-slate-200 bg-white p-4 pl-12 text-lg text-slate-800 placeholder-slate-500 focus:border-sky-500 focus:ring-sky-500"
                    aria-label={t('emergencyModal_contact2_placeholder')}
                />
            </div>
          
            {error && <p className="text-red-500 font-semibold">{error}</p>}
          
            <button
                type="submit"
                className="w-full rounded-lg bg-sky-600 px-8 py-4 text-xl font-bold text-white transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 mt-4"
            >
                {t('emergencyModal_save')}
            </button>
        </form>
      </div>
    </div>
  );
}