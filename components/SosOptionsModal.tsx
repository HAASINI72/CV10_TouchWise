
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { SirenIcon, PhoneArrowUpRightIcon } from './Icons';
import { useTranslation } from '../hooks/useTranslation';

interface SosOptionsModalProps {
  onClose: () => void;
}

export default function SosOptionsModal({ onClose }: SosOptionsModalProps) {
  const { emergencyContacts } = useAuth();
  const { t } = useTranslation();

  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`;
    onClose();
  };
  
  if (emergencyContacts.length < 2) {
      return (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center animate-slide-in-up" onClick={(e) => e.stopPropagation()}>
                <SirenIcon className="h-16 w-16 text-red-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-sky-900">{t('sosModal_notSet_title')}</h2>
                <p className="text-lg text-slate-600 mt-2">
                    {t('sosModal_notSet_description')}
                </p>
                <button onClick={onClose} className="w-full mt-6 rounded-lg bg-slate-200 px-8 py-3 text-lg font-bold text-slate-700 transition hover:bg-slate-300">
                    {t('sosModal_close')}
                </button>
            </div>
        </div>
      )
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md text-center animate-slide-in-up" onClick={(e) => e.stopPropagation()}>
        <SirenIcon className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-sky-900">{t('sosModal_title')}</h2>
        <p className="text-lg text-slate-600 mt-2 mb-6">
          {t('sosModal_description')}
        </p>
        
        <div className="space-y-4">
            <button 
                onClick={() => handleCall(emergencyContacts[0])}
                className="w-full flex items-center justify-between text-left p-4 bg-sky-100 hover:bg-sky-200 rounded-lg transition-colors group"
            >
                <div>
                    <p className="text-sm font-semibold text-sky-600">{t('sosModal_contact1')}</p>
                    <p className="text-xl font-bold text-sky-900">{emergencyContacts[0]}</p>
                </div>
                <PhoneArrowUpRightIcon className="h-8 w-8 text-sky-500 group-hover:text-sky-700 transition-colors" />
            </button>
            <button 
                onClick={() => handleCall(emergencyContacts[1])}
                className="w-full flex items-center justify-between text-left p-4 bg-sky-100 hover:bg-sky-200 rounded-lg transition-colors group"
            >
                 <div>
                    <p className="text-sm font-semibold text-sky-600">{t('sosModal_contact2')}</p>
                    <p className="text-xl font-bold text-sky-900">{emergencyContacts[1]}</p>
                </div>
                <PhoneArrowUpRightIcon className="h-8 w-8 text-sky-500 group-hover:text-sky-700 transition-colors" />
            </button>
        </div>

         <button onClick={onClose} className="w-full mt-6 rounded-lg bg-slate-200 px-8 py-3 text-lg font-bold text-slate-700 transition hover:bg-slate-300">
            {t('sosModal_cancel')}
        </button>
      </div>
    </div>
  );
}