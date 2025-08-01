
import React, { useState } from 'react';
import { UserIcon, PlusIcon, BackspaceIcon } from '../../components/Icons';
import { useTranslation } from '../../hooks/useTranslation';

interface Contact {
  name: string;
  phone: string;
}

// --- PHONE SIMULATOR COMPONENTS ---

const ContactList = ({ contacts, onShowAddForm }: { contacts: Contact[], onShowAddForm: () => void }) => {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex justify-between items-center py-3 px-4 border-b border-slate-200 flex-shrink-0">
            <div className="w-12"></div> {/* Spacer */}
            <h5 className="font-bold text-xl text-slate-800">{t('practice_contacts_list_title')}</h5>
            <div className="w-12"></div> {/* Spacer */}
            </div>

            {/* List Body */}
            <div className="flex-grow overflow-y-auto">
            {contacts.length === 0 ? (
                <div className="text-center text-slate-500 pt-20 px-6">
                <p className="text-lg">{t('practice_contacts_list_empty')}</p>
                <p className="mt-2">{t('practice_contacts_list_empty_tip')}</p>
                </div>
            ) : (
                <ul className="divide-y divide-slate-200">
                {contacts.map((contact, index) => (
                    <li key={index} className="flex items-center gap-4 p-4">
                    <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <UserIcon className="w-8 h-8 text-slate-400" />
                    </div>
                    <div>
                        <p className="font-semibold text-lg text-slate-800">{contact.name}</p>
                        <p className="text-md text-slate-500">{contact.phone}</p>
                    </div>
                    </li>
                ))}
                </ul>
            )}
            </div>

            {/* Floating Action Button */}
            <div className="absolute bottom-6 right-6">
            <button
                onClick={onShowAddForm}
                className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300"
                aria-label={t('practice_contacts_add_button')}
            >
                <PlusIcon className="h-8 w-8" />
            </button>
            </div>
        </div>
    );
};

const AddContactForm = ({
  name,
  phone,
  onNameChange,
  onPhoneChange,
  onSave,
  onCancel,
}: {
  name: string;
  phone: string;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onSave: () => void;
  onCancel: () => void;
}) => {
  const { t } = useTranslation();
  const handleKeyPress = (key: string) => {
    if (phone.length < 20) {
      onPhoneChange(phone + key);
    }
  };

  const handleBackspace = () => {
    onPhoneChange(phone.slice(0, -1));
  };

  const keypadLayout = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0'];

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="flex justify-between items-center py-3 px-4 border-b border-slate-200 flex-shrink-0 bg-white">
        <button onClick={onCancel} className="text-lg text-blue-600 hover:text-blue-800 transition-colors">{t('practice_contacts_form_cancel')}</button>
        <h5 className="font-bold text-xl text-slate-800">{t('practice_contacts_form_title')}</h5>
        <button
          onClick={onSave}
          disabled={!name || !phone}
          className="text-lg font-bold text-blue-600 hover:text-blue-800 disabled:text-slate-400 transition-colors"
        >
          {t('practice_contacts_form_save')}
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-grow p-4 space-y-4 overflow-y-auto">
        <div className="flex flex-col items-center space-y-2 pt-2">
          <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center">
            <UserIcon className="w-14 h-14 text-slate-400" />
          </div>
          <button className="font-semibold text-blue-600 text-lg">{t('practice_contacts_form_addPhoto')}</button>
        </div>

        <div className="bg-white p-3 rounded-lg shadow-sm">
          <label htmlFor="practice-name" className="text-sm text-slate-500 px-1">{t('practice_contacts_form_name_label')}</label>
          <input
            type="text"
            id="practice-name"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder={t('practice_contacts_form_name_placeholder')}
            className="w-full pt-1 text-xl rounded-lg focus:ring-0 border-0 text-slate-800 placeholder-slate-400"
          />
        </div>
      </div>

      {/* Keypad Area */}
      <div className="flex-shrink-0 bg-slate-200/60 p-2">
        <div className="px-4 py-2 mb-2">
          <p className="w-full text-3xl text-slate-700 text-center tracking-widest min-h-[40px] break-all">{phone || ' '}</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {keypadLayout.map(key => (
            <button
              key={key}
              onClick={() => handleKeyPress(key)}
              className="py-3 rounded-lg bg-white/70 backdrop-blur-sm active:bg-slate-300 transition-colors text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <span className="block text-3xl font-light text-slate-800">{key}</span>
            </button>
          ))}
          <button
            onClick={handleBackspace}
            disabled={!phone}
            className="py-3 rounded-lg flex items-center justify-center bg-white/70 backdrop-blur-sm active:bg-slate-300 transition-colors disabled:opacity-30"
            aria-label={t('practice_contacts_form_backspace')}
          >
            <BackspaceIcon className="w-8 h-8 text-slate-700" />
          </button>
        </div>
      </div>
    </div>
  );
};


export default function ContactsPractice() {
  const { t } = useTranslation();
  const [view, setView] = useState<'list' | 'form'>('list');
  const [contacts, setContacts] = useState<Contact[]>([
    { name: 'Jane Doe', phone: '555-123-4567' },
    { name: 'Mom', phone: '555-987-6543' },
  ]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSave = () => {
    if (name && phone) {
      setContacts([...contacts, { name, phone }]);
      setName('');
      setPhone('');
      setView('list');
    }
  };

  const showAddForm = () => {
    setView('form');
  };

  const showListView = () => {
    setName('');
    setPhone('');
    setView('list');
  };

  return (
    <div className="bg-slate-100 p-4 sm:p-6 rounded-2xl border-2 border-slate-200">
        <div className="text-center mb-8">
            <h4 className="text-2xl font-bold text-slate-800">{t('practice_contacts_title')}</h4>
            <p className="text-lg text-slate-600 mb-6 max-w-3xl mx-auto">{t('practice_contacts_description')}</p>
        </div>
        
        <div className="flex justify-center">
            {/* Phone Mockup */}
            <div className="w-full max-w-sm mx-auto bg-gray-800 rounded-[40px] p-2 shadow-2xl ring-4 ring-gray-300">
                <div className="w-full h-[640px] bg-white rounded-[32px] flex flex-col relative overflow-hidden">
                {view === 'list' ? (
                    <ContactList contacts={contacts} onShowAddForm={showAddForm} />
                ) : (
                    <AddContactForm
                    name={name}
                    phone={phone}
                    onNameChange={setName}
                    onPhoneChange={setPhone}
                    onSave={handleSave}
                    onCancel={showListView}
                    />
                )}
                </div>
            </div>
        </div>
    </div>
  );
}