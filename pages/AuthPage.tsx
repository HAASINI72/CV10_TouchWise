
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { EnvelopeIcon, LockClosedIcon, UserIcon, PhoneIcon, MicrophoneVoiceIcon } from '../components/Icons';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from '../components/Logo';

interface AuthInputProps {
    id: string;
    type: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    IconComponent: React.FC<{ className?: string }>;
    onVoiceClick: () => void;
    isListening: boolean;
    showVoiceButton?: boolean;
}

const AuthInput: React.FC<AuthInputProps> = ({ id, type, value, onChange, placeholder, IconComponent, onVoiceClick, isListening, showVoiceButton = false }) => (
    <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
            <IconComponent className="h-6 w-6 text-slate-400" />
        </div>
        <input
            id={id}
            name={id}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required
            className="w-full rounded-lg border-2 border-slate-200 bg-white p-4 pl-12 pr-12 text-lg text-slate-800 placeholder-slate-500 focus:border-sky-500 focus:ring-sky-500"
        />
        {showVoiceButton && (
             <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                 <button
                    type="button"
                    onClick={onVoiceClick}
                    className={`p-1 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-slate-500 hover:bg-slate-200'}`}
                    aria-label={`Use voice to enter ${placeholder}`}
                >
                    <MicrophoneVoiceIcon className="h-6 w-6" />
                </button>
            </div>
        )}
    </div>
);

const VoiceStatusBox = ({ status }: { status: { type: 'idle' | 'listening' | 'error', message: string } }) => {
    if (status.type === 'idle' || !status.message) return null;

    const baseClasses = "my-4 p-3 rounded-lg text-center font-semibold transition-all";
    let styleClasses = '';

    if (status.type === 'listening') {
        styleClasses = "bg-green-100 text-green-800 ring-2 ring-green-300";
    } else if (status.type === 'error') {
        styleClasses = "bg-red-100 text-red-800 ring-2 ring-red-300";
    }

    return (
        <div className={`${baseClasses} ${styleClasses}`} role="alert">
            {status.message}
        </div>
    );
};

interface VoiceStatus {
    type: 'idle' | 'listening' | 'error';
    message: string;
}

export default function AuthPage() {
    const [isLoginView, setIsLoginView] = useState(true);
    const { login } = useAuth();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { lang } = useLanguage();

    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [formError, setFormError] = useState('');

    const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>({ type: 'idle', message: '' });
    const [currentListeningField, setCurrentListeningField] = useState<string | null>(null);
    const [speechSupport, setSpeechSupport] = useState(false);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechRecognition) {
            setSpeechSupport(true);
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.lang = lang;
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;
            recognitionRef.current = recognition;
        }
    }, [lang]);

    const getFieldName = (field: string) => {
        switch(field) {
            case 'login_username': return t('auth_usernameOrEmail');
            case 'email': return t('auth_emailAddress');
            case 'username': return t('auth_username');
            case 'phone': return t('auth_phoneNumber');
            default: return '';
        }
    }

    const handleVoiceInput = (field: 'login_username' | 'email' | 'username' | 'phone') => {
        if (!recognitionRef.current || currentListeningField) {
            if (currentListeningField) recognitionRef.current.stop();
            return;
        }

        const recognition = recognitionRef.current;
        setCurrentListeningField(field);
        setFormError(''); 
        setVoiceStatus({ type: 'listening', message: t('auth_voiceListening', { field: getFieldName(field) }) });

        recognition.onresult = (event: any) => {
            let transcript = event.results[0][0].transcript;
            
            if (field === 'email' || field === 'login_username') {
                transcript = transcript.toLowerCase().replace(/\s/g, '').replace(/ at /g, '@').replace(/ dot /g, '.');
            } else if (field === 'phone') {
                transcript = transcript.replace(/\D/g, '');
            }

            switch (field) {
                case 'email': setEmail(transcript); break;
                case 'username': setUsername(transcript); break;
                case 'phone': setPhone(transcript); break;
                case 'login_username': setUsername(transcript); break;
            }
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error', event.error);
            let errorMessage = t('auth_voiceError');
            if (event.error === 'no-speech') {
                errorMessage = t('auth_voiceNoSpeech');
            } else if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
                errorMessage = t('auth_voiceNotAllowed');
            }
            setVoiceStatus({ type: 'error', message: errorMessage });
        };

        recognition.onend = () => {
            setCurrentListeningField(null);
            if (voiceStatus.type === 'listening') {
                 setVoiceStatus({ type: 'idle', message: '' });
            }
        };

        recognition.start();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormError('');
        setVoiceStatus({ type: 'idle', message: '' });

        if (isLoginView) {
            if (!username || !password) {
                setFormError(t('auth_fillAllFields'));
                return;
            }
            login();
            navigate('/home');
        } else {
            if (!email || !username || !phone || !password || !confirmPassword) {
                setFormError(t('auth_fillAllFields'));
                return;
            }
            if (password !== confirmPassword) {
                setFormError(t('auth_passwordsDoNotMatch'));
                return;
            }
            try {
                localStorage.setItem('isNewSignup', 'true');
            } catch (error) {
                console.error("Could not set signup flag in localStorage", error);
            }
            login();
            navigate('/home');
        }
    };

    const toggleView = () => {
        setIsLoginView(!isLoginView);
        setFormError('');
        setVoiceStatus({ type: 'idle', message: '' });
        setEmail('');
        setUsername('');
        setPhone('');
        setPassword('');
        setConfirmPassword('');
        try {
            localStorage.removeItem('isNewSignup');
        } catch (error) {
            console.error("Could not remove signup flag from localStorage", error);
        }
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4 bg-gradient-to-br from-sky-50 to-fuchsia-50">
            <div className="w-full max-w-lg">
                <div className="mb-8 text-center animate-slide-in-up">
                    <Logo className="w-72 max-w-full h-auto mx-auto" />
                    <p className="mt-4 text-xl text-sky-700">
                        {t('appSlogan')}
                    </p>
                </div>
                
                <div 
                    className="rounded-2xl bg-white/70 backdrop-blur-xl p-8 shadow-2xl sm:p-12 animate-slide-in-up" 
                    style={{animationDelay: '150ms'}}
                >
                    <h2 className="mb-2 text-center text-3xl font-bold text-sky-900">
                        {isLoginView ? t('auth_welcomeBack') : t('auth_createAccount')}
                    </h2>
                    
                    <VoiceStatusBox status={voiceStatus} />
                    {formError && <p className="my-4 text-center font-semibold text-red-500">{formError}</p>}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {isLoginView ? (
                            <>
                                <AuthInput
                                    id="username"
                                    type="text"
                                    value={username}
                                    onChange={e => setUsername(e.target.value)}
                                    placeholder={t('auth_usernameOrEmail')}
                                    IconComponent={UserIcon}
                                    showVoiceButton={speechSupport}
                                    isListening={currentListeningField === 'login_username'}
                                    onVoiceClick={() => handleVoiceInput('login_username')}
                                />
                                <AuthInput
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder={t('auth_password')}
                                    IconComponent={LockClosedIcon}
                                    isListening={false}
                                    onVoiceClick={()=>{}}
                                />
                            </>
                        ) : (
                            <>
                                <AuthInput
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder={t('auth_emailAddress')}
                                    IconComponent={EnvelopeIcon}
                                    showVoiceButton={speechSupport}
                                    isListening={currentListeningField === 'email'}
                                    onVoiceClick={() => handleVoiceInput('email')}
                                />
                                <AuthInput
                                    id="username"
                                    type="text"
                                    value={username}
                                    onChange={e => setUsername(e.target.value)}
                                    placeholder={t('auth_username')}
                                    IconComponent={UserIcon}
                                    showVoiceButton={speechSupport}
                                    isListening={currentListeningField === 'username'}
                                    onVoiceClick={() => handleVoiceInput('username')}
                                />
                                <AuthInput
                                    id="phone"
                                    type="tel"
                                    value={phone}
                                    onChange={e => setPhone(e.target.value)}
                                    placeholder={t('auth_phoneNumber')}
                                    IconComponent={PhoneIcon}
                                    showVoiceButton={speechSupport}
                                    isListening={currentListeningField === 'phone'}
                                    onVoiceClick={() => handleVoiceInput('phone')}
                                />
                                <AuthInput
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder={t('auth_password')}
                                    IconComponent={LockClosedIcon}
                                    isListening={false}
                                    onVoiceClick={()=>{}}
                                />
                                <AuthInput
                                    id="confirmPassword"
                                    type="password"
                                    value={confirmPassword}
                                    onChange={e => setConfirmPassword(e.target.value)}
                                    placeholder={t('auth_confirmPassword')}
                                    IconComponent={LockClosedIcon}
                                    isListening={false}
                                    onVoiceClick={()=>{}}
                                />
                            </>
                        )}
                        
                        <div>
                            <button
                                type="submit"
                                className="w-full rounded-lg bg-gradient-to-r from-sky-500 to-fuchsia-500 px-8 py-4 text-xl font-bold text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 shadow-lg"
                            >
                                {isLoginView ? t('auth_login') : t('auth_signup')}
                            </button>
                        </div>
                    </form>

                    <div className="mt-6 text-center">
                        <button onClick={toggleView} className="text-lg font-medium text-sky-600 hover:text-sky-800">
                            {isLoginView ? t('auth_switchToSignup') : t('auth_switchToLogin')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}