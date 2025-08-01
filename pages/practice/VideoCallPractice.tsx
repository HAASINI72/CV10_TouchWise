
import React, { useState, useEffect, useRef } from 'react';
import { UserIcon, MicrophoneOnIcon, MicrophoneOffIcon, VideoOnIcon, VideoOffIcon, PhoneDeclineIcon, PhoneAcceptIcon } from '../../components/Icons';
import { useTranslation } from '../../hooks/useTranslation';

type CallState = 'RINGING' | 'ACTIVE' | 'ENDED';

const callerName = "Sarah";
const callerAvatar = "https://picsum.photos/seed/sarah/150/150";
const callerVideoPlaceholder = "https://picsum.photos/seed/sarah-view/400/700";

// --- PHONE SIMULATOR COMPONENTS ---

const VideoFeed = ({ stream, isVideoOff, mirrored = false }: { stream: MediaStream | null; isVideoOff: boolean; mirrored?: boolean; }) => {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (videoRef.current && stream && !isVideoOff) {
            videoRef.current.srcObject = stream;
        }
    }, [stream, isVideoOff]);

    return (
        <div className="w-full h-full bg-slate-900 flex items-center justify-center">
            {isVideoOff || !stream ? (
                <UserIcon className="w-12 h-12 text-slate-600" />
            ) : (
                <video
                    ref={videoRef}
                    className={`w-full h-full object-cover ${mirrored ? 'scale-x-[-1]' : ''}`}
                    autoPlay
                    playsInline
                    muted // Local feed must be muted to prevent feedback
                />
            )}
        </div>
    );
};

const IncomingCallView = ({ onAccept, onDecline }: { onAccept: () => void, onDecline: () => void }) => {
    const { t } = useTranslation();
    return (
        <div className="absolute inset-0 bg-slate-800 flex flex-col items-center justify-between text-white p-8 bg-cover bg-center" style={{ backgroundImage: `url(${callerVideoPlaceholder})` }}>
            <div className="absolute inset-0 bg-black/50 backdrop-blur-md"></div>
            <div className="relative z-10 text-center pt-16">
                <img src={callerAvatar} alt={callerName} className="w-28 h-28 object-cover rounded-full ring-4 ring-white/20 mx-auto" />
                <h3 className="text-4xl font-bold mt-4">{callerName}</h3>
                <p className="text-xl mt-1 text-slate-300">{t('practice_videocall_incoming_title')}</p>
            </div>
            <div className="relative z-10 w-full flex justify-around items-center pb-8">
                <div className="text-center">
                    <button onClick={onDecline} className="w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center transition-transform hover:scale-110" aria-label={t('practice_videocall_incoming_decline')}>
                        <PhoneDeclineIcon className="w-10 h-10" />
                    </button>
                    <p className="mt-2 font-semibold">{t('practice_videocall_incoming_decline')}</p>
                </div>
                <div className="text-center">
                    <button onClick={onAccept} className="w-20 h-20 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center transition-transform hover:scale-110" aria-label={t('practice_videocall_incoming_accept')}>
                        <PhoneAcceptIcon className="w-10 h-10" />
                    </button>
                    <p className="mt-2 font-semibold">{t('practice_videocall_incoming_accept')}</p>
                </div>
            </div>
        </div>
    );
};

const ActiveCallView = ({ onEndCall }: { onEndCall: () => void }) => {
    const { t } = useTranslation();
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [userStream, setUserStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let stream: MediaStream | null = null;
        navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: true })
            .then(s => {
                stream = s;
                setUserStream(s);
                setError(null);
            })
            .catch(err => {
                console.error("Error accessing media devices:", err);
                setError(t('practice_videocall_active_error'));
            });
        
        return () => {
             stream?.getTracks().forEach(track => track.stop());
        };
    }, [t]);
    
    useEffect(() => {
        if (userStream) {
            userStream.getAudioTracks().forEach(track => track.enabled = !isMuted);
            userStream.getVideoTracks().forEach(track => track.enabled = !isVideoOff);
        }
    }, [isMuted, isVideoOff, userStream]);

    return (
        <>
            <img src={callerVideoPlaceholder} alt="Person on call" className="w-full h-full object-cover"/>
            
            <div className="absolute top-4 right-4 w-28 h-44 bg-slate-800 rounded-xl overflow-hidden shadow-lg border-2 border-white/20 flex items-center justify-center text-center">
                {error ? (
                    <div className="p-2 text-xs text-red-300"><p>{error}</p></div>
                ) : (
                    <VideoFeed stream={userStream} isVideoOff={isVideoOff} mirrored={true} />
                )}
            </div>

            <div className="absolute bottom-12 left-0 right-0 flex justify-center items-center gap-6">
                <button onClick={() => setIsVideoOff(p => !p)} className={`p-4 rounded-full transition-colors duration-200 ${isVideoOff ? 'bg-slate-600 text-white' : 'bg-white/20 backdrop-blur-sm hover:bg-white/40 text-white'}`} aria-label={isVideoOff ? t('practice_videocall_active_video_off') : t('practice_videocall_active_video_on')} disabled={!!error}>
                    {isVideoOff ? <VideoOffIcon /> : <VideoOnIcon />}
                </button>
                <button onClick={onEndCall} className="p-4 rounded-full bg-red-600 hover:bg-red-700 text-white transition-colors duration-200" aria-label={t('practice_videocall_active_end')}>
                    <PhoneDeclineIcon />
                </button>
                <button onClick={() => setIsMuted(p => !p)} className={`p-4 rounded-full transition-colors duration-200 ${isMuted ? 'bg-slate-600 text-white' : 'bg-white/20 backdrop-blur-sm hover:bg-white/40 text-white'}`} aria-label={isMuted ? t('practice_videocall_active_unmute') : t('practice_videocall_active_mute')} disabled={!!error}>
                    {isMuted ? <MicrophoneOffIcon /> : <MicrophoneOnIcon />}
                </button>
            </div>
        </>
    );
};

const CallEndedView = ({ onRestart }: { onRestart: () => void }) => {
    const { t } = useTranslation();
    return (
        <div className="absolute inset-0 bg-slate-800 flex flex-col items-center justify-center text-white p-4 text-center">
            <img src={callerAvatar} alt={`Avatar of ${callerName}`} className="w-28 h-28 object-cover rounded-full ring-4 ring-white/20 mb-4" />
            <h3 className="text-3xl font-bold">{callerName}</h3>
            <p className="text-lg mt-1 text-slate-300">{t('practice_videocall_ended_title')}</p>
            <button onClick={onRestart} className="mt-8 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
                {t('practice_videocall_ended_restart')}
            </button>
        </div>
    );
};


// --- MAIN COMPONENT ---

export default function VideoCallPractice() {
    const { t } = useTranslation();
    const [callState, setCallState] = useState<CallState>('RINGING');

    const handleAcceptCall = () => setCallState('ACTIVE');
    const handleDeclineCall = () => setCallState('ENDED');
    const handleEndCall = () => setCallState('ENDED');
    const handleRestart = () => setCallState('RINGING');

    const renderPhoneContent = () => {
        switch (callState) {
            case 'RINGING':
                return <IncomingCallView onAccept={handleAcceptCall} onDecline={handleDeclineCall} />;
            case 'ACTIVE':
                return <ActiveCallView onEndCall={handleEndCall} />;
            case 'ENDED':
                return <CallEndedView onRestart={handleRestart} />;
            default:
                return null;
        }
    }

    return (
        <div className="bg-slate-100 p-4 sm:p-6 rounded-2xl border-2 border-slate-200">
            <div className="text-center mb-8">
                <h4 className="text-2xl font-bold text-slate-800">{t('practice_videocall_title')}</h4>
                <p className="text-lg text-slate-600 mt-2 max-w-3xl mx-auto">{t('practice_videocall_description')}</p>
            </div>
            
            <div className="flex justify-center">
                {/* Phone Mockup */}
                <div className="w-full max-w-sm mx-auto bg-gray-800 rounded-[40px] p-2 shadow-2xl ring-4 ring-gray-300">
                    <div className="w-full h-[640px] bg-black rounded-[32px] flex flex-col relative overflow-hidden">
                        {renderPhoneContent()}
                    </div>
                </div>
            </div>
        </div>
    );
}