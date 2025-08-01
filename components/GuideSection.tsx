
import React from 'react';
import type { GuideContentSection } from '../types';
import { InfoIcon } from './Icons';
import { useTranslation } from '../hooks/useTranslation';

export const GuideSection: React.FC<{ section: GuideContentSection; animationIndex: number; }> = ({ section, animationIndex }) => {
    const { t } = useTranslation();

    return (
        <div 
            className="bg-white p-8 rounded-2xl shadow-md animate-slide-in-up"
            style={{ animationDelay: `${100 + animationIndex * 150}ms` }}
        >
            <h2 className="text-3xl font-bold text-slate-800 mb-6">{t(section.titleKey)}</h2>
            <div className="space-y-8">
                {section.steps.map((step, index) => (
                    <div key={index} className="flex flex-col md:flex-row gap-6 items-start">
                        {step.image && (
                            <img src={step.image} alt={`Illustration for ${t(step.headingKey)}`} className="w-full md:w-1/3 rounded-lg shadow-sm object-cover aspect-video"/>
                        )}
                        <div className="flex-1">
                            <h3 className="text-2xl font-semibold text-slate-700 mb-2">{t(step.headingKey)}</h3>
                            <p className="text-xl text-slate-600 leading-relaxed">{t(step.descriptionKey)}</p>
                        </div>
                    </div>
                ))}
                {section.tipsKeys && (
                    <div className="mt-8 p-6 bg-blue-50 border-l-4 border-blue-500 text-blue-800 rounded-r-lg">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <InfoIcon className="h-6 w-6 text-blue-500" />
                            </div>
                            <div className="ml-3">
                                <h4 className="text-xl font-bold mb-2">{t('guide_tips')}</h4>
                                <ul className="list-disc list-inside space-y-2 text-lg">
                                    {section.tipsKeys.map((tipKey, i) => <li key={i}>{t(tipKey)}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
                {section.practice && <div className="mt-8">{section.practice}</div>}
            </div>
        </div>
    );
};