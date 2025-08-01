import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import { Logo } from '../components/Logo';

export default function SplashScreen() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/login', { replace: true });
        }, 3500); // Increased delay slightly for the new animation

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 overflow-hidden">
            <div className="animate-slide-in-up">
                <Logo className="w-64 max-w-[80%] h-auto" />
            </div>
            <p 
                className="mt-6 text-xl text-sky-700 animate-fade-in"
                style={{ animationDelay: '500ms' }}
            >
                {t('appSlogan')}
            </p>
        </div>
    );
}
