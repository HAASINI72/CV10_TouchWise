
import React, { useState, useRef, useEffect } from 'react';
import { FlipCameraIcon, CameraIcon as GalleryPlaceholderIcon } from '../../components/Icons';
import { useTranslation } from '../../hooks/useTranslation';

const CameraUI = () => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [lastPhoto, setLastPhoto] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [flash, setFlash] = useState(false);

  const startCamera = async (mode: 'user' | 'environment') => {
    // Stop any existing stream before starting a new one
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }

    try {
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode }
      });
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
      setError(null);
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError(t('practice_camera_error'));
      setStream(null);
    }
  };

  useEffect(() => {
    startCamera(facingMode);
    
    // Cleanup function to stop the camera when the component unmounts
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const currentStream = videoRef.current.srcObject as MediaStream;
        currentStream.getTracks().forEach(track => track.stop());
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facingMode]);

  const takePhoto = () => {
    if (videoRef.current && canvasRef.current && !error) {
      setFlash(true);
      setTimeout(() => setFlash(false), 200);

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        // Flip the image horizontally if it's the front camera
        if (facingMode === 'user') {
          context.translate(video.videoWidth, 0);
          context.scale(-1, 1);
        }

        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setLastPhoto(dataUrl);

        // Reset transform for next draw
        if (facingMode === 'user') {
            context.setTransform(1, 0, 0, 1, 0, 0);
        }
      }
    }
  };

  const flipCamera = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden">
        {/* Main Viewport */}
        <video 
            ref={videoRef} 
            className={`w-full h-full object-cover transition-transform duration-300 ${facingMode === 'user' ? 'scale-x-[-1]' : ''}`} 
            autoPlay 
            playsInline 
            muted 
        />
        
        {/* Flash Effect */}
        {flash && <div className="absolute inset-0 bg-white opacity-80" style={{ animation: 'ping 0.2s cubic-bezier(0, 0, 0.2, 1)' }}></div>}
        
        {/* Error Message */}
        {error && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white bg-black bg-opacity-70 text-center p-6">
                <p className="font-semibold text-lg">{error}</p>
                <p className="mt-2 text-base text-slate-300">{t('practice_camera_error_tip')}</p>
            </div>
        )}

        {/* Controls Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/60 to-transparent">
            <div className="flex justify-between items-center">
                {/* Gallery Thumbnail */}
                <div className="w-16 h-16 rounded-xl bg-slate-800 border-2 border-white/50 overflow-hidden flex items-center justify-center">
                    {lastPhoto ? (
                        <img src={lastPhoto} alt={t('practice_camera_gallery_alt')} className="w-full h-full object-cover" />
                    ) : (
                        <GalleryPlaceholderIcon className="w-8 h-8 text-slate-400" />
                    )}
                </div>

                {/* Shutter Button */}
                <button
                    onClick={takePhoto}
                    disabled={!!error}
                    className="h-24 w-24 bg-white rounded-full border-[6px] border-black/20 ring-4 ring-white/30 active:bg-slate-200 focus:outline-none focus:ring-blue-500 focus:ring-offset-4 focus:ring-offset-black/50 disabled:bg-slate-400 disabled:ring-0"
                    aria-label={t('practice_camera_shutter_button')}
                />

                {/* Flip Camera Button */}
                <button 
                  onClick={flipCamera}
                  disabled={!!error} 
                  className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center active:bg-white/40 disabled:opacity-50"
                  aria-label={t('practice_camera_flip_button')}
                >
                    <FlipCameraIcon className="w-9 h-9 text-white" />
                </button>
            </div>
        </div>
        
        <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}


export default function CameraPractice() {
  const { t } = useTranslation();
  return (
    <div className="bg-slate-100 p-6 sm:p-8 rounded-2xl border-2 border-slate-200">
      <h4 className="text-2xl font-bold mb-4 text-slate-800">{t('practice_camera_title')}</h4>
      <p className="text-lg text-slate-600 mb-6">{t('practice_camera_description')}</p>

      <div className="max-w-sm mx-auto bg-gray-800 rounded-[40px] p-2 shadow-2xl ring-4 ring-gray-300">
        <div className="w-full h-[640px] bg-black rounded-[32px] flex flex-col relative overflow-hidden">
          <CameraUI />
        </div>
      </div>
    </div>
  );
}