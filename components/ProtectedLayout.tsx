
import React, { useState } from 'react';
import { Outlet, Navigate, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HomeIcon, LogoutIcon, SirenIcon } from './Icons';
import AIAssistantWidget from './AIAssistantWidget';
import EmergencyContactModal from './EmergencyContactModal';
import SosOptionsModal from './SosOptionsModal';
import FontSizeControl from './FontSizeControl';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from '../hooks/useTranslation';
import { Logo } from './Logo';

const Header = () => {
  const { logout } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showSosOptions, setShowSosOptions] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSosClick = () => {
    setShowSosOptions(true);
  };

  return (
    <>
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2">
            <Link to="/home" className="flex items-center gap-3">
              <Logo className="w-40 h-auto" />
            </Link>
            <div className="flex items-center gap-2 sm:gap-4">
              <LanguageSwitcher />
              <FontSizeControl />
              <Link
                to="/home"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-sky-100 hover:bg-sky-200 text-sky-700 font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
                aria-label={t('header_home')}
              >
                <HomeIcon />
                <span>{t('header_home')}</span>
              </Link>
              <button
                onClick={handleSosClick}
                className="flex items-center gap-2 px-3 py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                aria-label={t('header_sos')}
              >
                <SirenIcon />
                <span className="hidden sm:inline">{t('header_sos')}</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
                aria-label={t('header_logout')}
              >
                <LogoutIcon />
                <span className="hidden sm:inline">{t('header_logout')}</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      {showSosOptions && <SosOptionsModal onClose={() => setShowSosOptions(false)} />}
    </>
  );
};

const Footer = () => {
    const { t } = useTranslation();
    return (
        <footer className="bg-white/80 mt-12">
            <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sky-700">
            <p>{t('footer_copyright', { year: new Date().getFullYear() })}</p>
            </div>
        </footer>
    );
};

export const ProtectedLayout = () => {
  const { isAuthenticated, isContactModalNeeded } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-slide-in-up">
        <Outlet />
      </main>
      <Footer />
      <AIAssistantWidget />
      {isContactModalNeeded && <EmergencyContactModal />}
    </div>
  );
};