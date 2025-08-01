
import React from 'react';
import { useFontSize, type FontSize } from '../context/FontSizeContext';
import { PlusIcon, MinusIcon } from './Icons';
import { useTranslation } from '../hooks/useTranslation';

const sizeOrder: FontSize[] = ['sm', 'base', 'lg', 'xl'];

const sizeLabels: Record<FontSize, string> = {
  sm: 'Small',
  base: 'Medium',
  lg: 'Large',
  xl: 'Extra Large'
};

const FontSizeControl = () => {
  const { fontSize, setFontSize } = useFontSize();
  const { t } = useTranslation();
  
  const currentIndex = sizeOrder.indexOf(fontSize);

  const increaseSize = () => {
    if (currentIndex < sizeOrder.length - 1) {
      setFontSize(sizeOrder[currentIndex + 1]);
    }
  };

  const decreaseSize = () => {
    if (currentIndex > 0) {
      setFontSize(sizeOrder[currentIndex - 1]);
    }
  };

  const isMinSize = currentIndex === 0;
  const isMaxSize = currentIndex === sizeOrder.length - 1;

  return (
    <div className="hidden sm:flex items-center gap-1 bg-slate-100 p-1 rounded-lg" role="group" aria-label="Font size controls">
      <button
        onClick={decreaseSize}
        disabled={isMinSize}
        className="w-9 h-9 rounded-md text-slate-600 hover:bg-slate-200 disabled:text-slate-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-sky-500"
        aria-label={t('fontSize_decrease')}
        aria-disabled={isMinSize}
      >
        <MinusIcon className="h-5 w-5" />
      </button>
      <div className="font-semibold text-slate-600 w-10 text-center text-sm" aria-live="polite" aria-atomic="true">
        <span className="sr-only">{t('fontSize_current', { size: sizeLabels[fontSize] })}</span>
        <span aria-hidden="true" className="font-bold text-lg" style={{ fontSize: '1.125rem' }}>A</span>
      </div>
      <button
        onClick={increaseSize}
        disabled={isMaxSize}
        className="w-9 h-9 rounded-md text-slate-600 hover:bg-slate-200 disabled:text-slate-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-sky-500"
        aria-label={t('fontSize_increase')}
        aria-disabled={isMaxSize}
      >
        <PlusIcon className="h-5 w-5" />
      </button>
    </div>
  );
};

export default FontSizeControl;