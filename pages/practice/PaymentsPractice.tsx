
import React, { useState, useEffect, useRef } from 'react';
import { PhoneIcon, BankIcon, UserIcon, CheckCircleIcon, BackspaceIcon, QrCodeIcon } from '../../components/Icons';
import { useTranslation } from '../../hooks/useTranslation';

type View = 'home' | 'details' | 'pin' | 'processing' | 'success' | 'bank' | 'qrScanner';

interface Recipient {
    name: string;
    detail: string;
    type: 'Mobile' | 'Bank' | 'QR';
}

const PHONE_RECIPIENT: Recipient = { name: 'Alex Green', detail: '987-654-3210', type: 'Mobile' };
const QR_RECIPIENT: Recipient = { name: 'Corner Cafe', detail: 'UPI ID: cornercafe@okbank', type: 'QR' };

const HomeView = ({ onSelectMethod }: { onSelectMethod: (method: 'phone' | 'bank' | 'qr') => void }) => {
    const { t } = useTranslation();
    const ActionButton = ({ Icon, text, onClick }: { Icon: React.FC<{ className?: string }>, text: string, onClick: () => void }) => (
        <button
            onClick={onClick}
            className="flex flex-col items-center justify-center gap-2 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            aria-label={text}
        >
            <div className="p-3 bg-blue-100 rounded-full">
                <Icon className="w-8 h-8 text-blue-600" />
            </div>
            <span className="font-semibold text-slate-700 text-center text-md">{text}</span>
        </button>
    );

    return (
        <div className="flex flex-col h-full bg-white">
            <div className="p-4 border-b border-slate-200 text-center"><h5 className="font-bold text-xl text-slate-800">{t('practice_payments_home_title')}</h5></div>
            <div className="p-6 space-y-4">
                <h6 className="font-semibold text-lg text-slate-600">{t('practice_payments_home_sendMoney')}</h6>
                <div className="grid grid-cols-3 gap-4">
                    <ActionButton Icon={PhoneIcon} text={t('practice_payments_home_toMobile')} onClick={() => onSelectMethod('phone')} />
                    <ActionButton Icon={BankIcon} text={t('practice_payments_home_toBank')} onClick={() => onSelectMethod('bank')} />
                    <ActionButton Icon={QrCodeIcon} text={t('practice_payments_home_toQR')} onClick={() => onSelectMethod('qr')} />
                </div>
            </div>
        </div>
    );
};

const BankAccountView = ({ onDetailsEntered, onBack }: { onDetailsEntered: (recipient: Recipient) => void, onBack: () => void }) => {
    const { t } = useTranslation();
    const [account, setAccount] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (account && name) {
            onDetailsEntered({ name, detail: `A/c: ...${account.slice(-4)}`, type: 'Bank' });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col h-full bg-slate-50">
            <div className="flex items-center justify-between p-3 text-center border-b border-slate-200 bg-white">
                <button type="button" onClick={onBack} className="text-lg text-blue-600 hover:text-blue-800 transition-colors px-2">{t('practice_payments_details_back')}</button>
                <h5 className="font-bold text-xl text-slate-800">{t('practice_payments_bank_title')}</h5>
                <div className="w-14"></div>
            </div>
            <div className="p-4 space-y-4 flex-grow">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                    <label htmlFor="practice-account" className="text-sm text-slate-500 px-1">{t('practice_payments_bank_accountLabel')}</label>
                    <input type="number" id="practice-account" value={account} onChange={e => setAccount(e.target.value)} placeholder={t('practice_payments_bank_accountPlaceholder')} className="w-full pt-1 text-xl rounded-lg focus:ring-0 border-0 text-slate-800 placeholder-slate-400" required autoFocus />
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                    <label htmlFor="practice-name" className="text-sm text-slate-500 px-1">{t('practice_payments_bank_nameLabel')}</label>
                    <input type="text" id="practice-name" value={name} onChange={e => setName(e.target.value)} placeholder={t('practice_payments_bank_namePlaceholder')} className="w-full pt-1 text-xl rounded-lg focus:ring-0 border-0 text-slate-800 placeholder-slate-400" required />
                </div>
            </div>
            <div className="p-4 bg-white border-t border-slate-200">
                <button type="submit" disabled={!account || !name} className="w-full py-4 bg-blue-600 text-white font-bold text-xl rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-400">
                    {t('practice_payments_bank_proceed')}
                </button>
            </div>
        </form>
    );
};

const QrScannerView = ({ onQrScanned, onBack }: { onQrScanned: () => void; onBack: () => void; }) => {
    const { t } = useTranslation();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [error, setError] = useState<string | null>(null);
    const [scanState, setScanState] = useState<'scanning' | 'scanned'>('scanning');

    useEffect(() => {
        let stream: MediaStream | null = null;
        
        navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
            .then(s => {
                stream = s;
                if (videoRef.current) videoRef.current.srcObject = stream;
                setError(null);
                
                const timer = setTimeout(() => {
                    setScanState('scanned');
                    const scanSuccessTimer = setTimeout(onQrScanned, 1000);
                    return () => clearTimeout(scanSuccessTimer);
                }, 2500); // Simulate scan after 2.5s
                return () => clearTimeout(timer);
            })
            .catch(err => {
                console.error("Camera error:", err);
                setError(t('practice_payments_qr_error'));
            });

        return () => stream?.getTracks().forEach(track => track.stop());
    }, [onQrScanned, t]);

    return (
        <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden text-white">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay playsInline muted />
            {error ? (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 text-center p-4">
                    <p className="font-semibold text-lg">{error}</p>
                    <button onClick={onBack} className="mt-4 px-4 py-2 bg-blue-600 rounded-lg">{t('practice_payments_qr_back')}</button>
                </div>
            ) : (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/50">
                    <div className="absolute top-4 left-2"><button onClick={onBack} className="text-lg text-white hover:text-blue-300 transition-colors p-2">{t('practice_payments_details_back')}</button></div>
                    <p className="text-lg font-semibold bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm">
                        {scanState === 'scanning' ? t('practice_payments_qr_scanning') : t('practice_payments_qr_scanned')}
                    </p>
                    <div className={`w-64 h-64 border-4 rounded-lg transition-all duration-500 ${scanState === 'scanning' ? 'border-white/50' : 'border-green-400 shadow-2xl shadow-green-500/50'}`} />
                </div>
            )}
        </div>
    );
};


const EnterDetailsView = ({ recipient, onPay, onBack }: { recipient: Recipient; onPay: (amount: number) => void; onBack: () => void }) => {
    const { t } = useTranslation();
    const [amount, setAmount] = useState('');

    const handlePay = () => {
        const value = parseFloat(amount);
        if (value > 0) onPay(value);
    };

    return (
        <div className="flex flex-col h-full bg-slate-50">
            <div className="flex items-center justify-between p-3 text-center border-b border-slate-200 bg-white">
                <button onClick={onBack} className="text-lg text-blue-600 hover:text-blue-800 transition-colors px-2">{t('practice_payments_details_back')}</button>
                <h5 className="font-bold text-xl text-slate-800">{t('practice_payments_details_title')}</h5>
                <div className="w-14"></div>
            </div>
            <div className="p-4 space-y-4 flex-grow">
                <div className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0"><UserIcon className="w-8 h-8 text-slate-400" /></div>
                    <div>
                        <p className="font-bold text-lg text-slate-800">{recipient.name}</p>
                        <p className="text-md text-slate-500">{recipient.type}: {recipient.detail}</p>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm text-center">
                    <label htmlFor="amount-input" className="text-lg font-medium text-slate-600">{t('practice_payments_details_amountLabel')}</label>
                    <div className="flex items-center justify-center mt-2">
                        <span className="text-5xl font-bold text-slate-800">$</span>
                        <input id="amount-input" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" className="text-5xl font-bold text-slate-800 bg-transparent w-full text-center border-none focus:ring-0" autoFocus />
                    </div>
                </div>
            </div>
            <div className="p-4 bg-white border-t border-slate-200">
                <button onClick={handlePay} disabled={!amount || parseFloat(amount) <= 0} className="w-full py-4 bg-blue-600 text-white font-bold text-xl rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-400">
                    {t('practice_payments_details_proceed')}
                </button>
            </div>
        </div>
    );
};

const PinEntryView = ({ amount, recipient, onPinEntered }: { amount: number; recipient: Recipient; onPinEntered: () => void }) => {
    const { t } = useTranslation();
    const [pin, setPin] = useState('');
    const PIN_LENGTH = 4;

    useEffect(() => {
        if (pin.length === PIN_LENGTH) {
            const timer = setTimeout(onPinEntered, 300);
            return () => clearTimeout(timer);
        }
    }, [pin, onPinEntered]);

    const handleKeyPress = (key: string) => {
        if (pin.length < PIN_LENGTH) setPin(pin + key);
    };
    const handleBackspace = () => setPin(pin.slice(0, -1));

    const keypadLayout = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0'];

    return (
        <div className="flex flex-col h-full bg-slate-800 text-white">
            <div className="flex-grow p-6 flex flex-col items-center justify-center text-center">
                 <p className="text-slate-300">{t('practice_payments_pin_sending', { amount: amount.toFixed(2), recipient: recipient.name })}</p>
                 <p className="text-xl font-bold mb-8">{recipient.name}</p>
                 <p className="font-semibold mb-4">{t('practice_payments_pin_enter')}</p>
                 <div className="flex gap-4 mb-8" aria-label={t('practice_payments_pin_aria', { count: pin.length })}>
                    {Array.from({ length: PIN_LENGTH }).map((_, i) => (
                        <div key={i} className={`w-4 h-4 rounded-full transition-colors ${i < pin.length ? 'bg-white' : 'bg-slate-600'}`}></div>
                    ))}
                 </div>
            </div>
            <div className="flex-shrink-0 bg-slate-900/60 p-2">
                 <div className="grid grid-cols-3 gap-2">
                    {keypadLayout.map((key, i) => (
                         <button key={i} onClick={() => key && handleKeyPress(key)} disabled={!key} className="py-3 rounded-lg active:bg-slate-700 disabled:opacity-0 transition-colors text-center focus:outline-none focus:ring-2 focus:ring-blue-500">
                             <span className="block text-3xl font-light">{key}</span>
                         </button>
                    ))}
                     <button onClick={handleBackspace} disabled={!pin} aria-label="Backspace" className="py-3 rounded-lg flex items-center justify-center active:bg-slate-700 disabled:opacity-30 transition-colors"><BackspaceIcon className="w-8 h-8" /></button>
                 </div>
            </div>
        </div>
    );
};

const ProcessingView = ({ amount, recipient }: { amount: number; recipient: Recipient }) => {
    const { t } = useTranslation();
    const dots = ['.', '..', '...'];
    const [dot, setDot] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => setDot(d => (d + 1) % dots.length), 300);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col h-full bg-white items-center justify-center text-center p-6" role="alert" aria-live="assertive">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-6"></div>
            <h3 className="text-2xl font-bold text-slate-800">{t('practice_payments_processing_title')}</h3>
            <p className="text-lg mt-2 text-slate-600">{t('practice_payments_processing_description', { amount: amount.toFixed(2), recipient: recipient.name })}{dots[dot]}</p>
        </div>
    );
}

const SuccessView = ({ amount, recipient, onDone }: { amount: number; recipient: Recipient; onDone: () => void }) => {
    const { t } = useTranslation();
    return (
    <div className="flex flex-col h-full bg-white items-center justify-center text-center p-6" role="alert" aria-live="assertive">
        <CheckCircleIcon className="h-24 w-24 text-green-500 mb-4" />
        <p className="text-2xl text-slate-700">{t('practice_payments_success_title_line1')}</p>
        <p className="text-5xl font-bold my-2 text-slate-800">${amount.toFixed(2)}</p>
        <p className="text-2xl text-slate-700">{t('practice_payments_success_title_line2')}</p>
        <div className="mt-6 text-lg bg-slate-100 py-3 px-6 rounded-lg">
            <p className="text-slate-500">{t('practice_payments_success_to', { recipient: recipient.name })}</p>
        </div>
        <button onClick={onDone} className="mt-8 w-full max-w-xs py-3 bg-blue-600 text-white font-bold text-xl rounded-lg hover:bg-blue-700 transition-colors">{t('practice_payments_success_done')}</button>
    </div>
)};


export default function PaymentsPractice() {
    const { t } = useTranslation();
    const [view, setView] = useState<View>('home');
    const [amount, setAmount] = useState(0);
    const [recipient, setRecipient] = useState<Recipient | null>(null);

    const handleBackToHome = () => {
        setView('home');
        setRecipient(null);
        setAmount(0);
    };

    const handleSelectMethod = (method: 'phone' | 'bank' | 'qr') => {
        if (method === 'phone') {
            setRecipient(PHONE_RECIPIENT);
            setView('details');
        } else if (method === 'bank') {
            setView('bank');
        } else {
            setView('qrScanner');
        }
    };

    const handleBankDetailsEntered = (bankRecipient: Recipient) => {
        setRecipient(bankRecipient);
        setView('details');
    };

    const handleQrScanned = () => {
        setRecipient(QR_RECIPIENT);
        setView('details');
    };

    const handlePay = (amt: number) => {
        setAmount(amt);
        setView('pin');
    };

    const handlePinEntered = () => {
        setView('processing');
        setTimeout(() => setView('success'), 2500);
    };

    const renderView = () => {
        switch (view) {
            case 'bank': return <BankAccountView onDetailsEntered={handleBankDetailsEntered} onBack={handleBackToHome} />;
            case 'qrScanner': return <QrScannerView onQrScanned={handleQrScanned} onBack={handleBackToHome} />;
            case 'details': return recipient && <EnterDetailsView recipient={recipient} onPay={handlePay} onBack={handleBackToHome} />;
            case 'pin': return recipient && <PinEntryView amount={amount} recipient={recipient} onPinEntered={handlePinEntered} />;
            case 'processing': return recipient && <ProcessingView amount={amount} recipient={recipient} />;
            case 'success': return recipient && <SuccessView amount={amount} recipient={recipient} onDone={handleBackToHome} />;
            case 'home':
            default:
                return <HomeView onSelectMethod={handleSelectMethod} />;
        }
    };

    return (
        <div className="bg-slate-100 p-6 sm:p-8 rounded-2xl border-2 border-slate-200">
            <h4 className="text-2xl font-bold mb-4 text-slate-800">{t('practice_payments_title')}</h4>
            <p className="text-lg text-slate-600 mb-6">{t('practice_payments_sim_description')}</p>
            <div className="max-w-sm mx-auto bg-gray-800 rounded-[40px] p-2 shadow-2xl ring-4 ring-gray-300">
                <div className="w-full h-[640px] bg-white rounded-[32px] flex flex-col relative overflow-hidden">
                    {renderView()}
                </div>
            </div>
        </div>
    );
}