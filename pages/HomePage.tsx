
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GUIDE_TOPICS } from '../data/content';
import type { GuideTopic } from '../types';
import { SparklesIcon, SpeakerWaveIcon } from '../components/Icons';
import { speak, cancelSpeech } from '../services/speech';
import { useTranslation } from '../hooks/useTranslation';


const GuideCard: React.FC<{ topic: GuideTopic }> = ({ topic }) => {
  const { t, lang } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);

  const topicTitle = t(topic.titleKey);
  const topicDescription = t(topic.descriptionKey);

  const handleMouseEnter = () => {
    setIsHovered(true);
    speak(`${topicTitle}. ${topicDescription}`, lang);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    cancelSpeech();
  };
  
  const colorStyles: { [key: string]: { base: string, iconBg: string, text: string, title: string, description: string, gradient: string } } = {
    sky: { base: 'bg-sky-50', iconBg: 'bg-sky-100', text: 'text-sky-600', title: 'text-sky-900', description: 'text-sky-800', gradient: 'from-sky-400 to-sky-600'},
    amber: { base: 'bg-amber-50', iconBg: 'bg-amber-100', text: 'text-amber-600', title: 'text-amber-900', description: 'text-amber-800', gradient: 'from-amber-400 to-orange-500'},
    emerald: { base: 'bg-emerald-50', iconBg: 'bg-emerald-100', text: 'text-emerald-600', title: 'text-emerald-900', description: 'text-emerald-800', gradient: 'from-emerald-400 to-emerald-600'},
    fuchsia: { base: 'bg-fuchsia-50', iconBg: 'bg-fuchsia-100', text: 'text-fuchsia-600', title: 'text-fuchsia-900', description: 'text-fuchsia-800', gradient: 'from-fuchsia-500 to-pink-500'},
  };

  const styles = colorStyles[topic.color] || colorStyles.sky;

  return (
    <Link 
      to={topic.path} 
      className={`group relative block ${styles.base} rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 transform overflow-hidden`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${styles.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
      <div className="relative flex items-center gap-6">
        <div className={`${styles.iconBg} ${styles.text} p-4 rounded-full transition-colors group-hover:bg-white/30 group-hover:text-white`}>
          <topic.Icon className="h-10 w-10" />
        </div>
        <div>
          <h3 className={`text-2xl font-bold ${styles.title} group-hover:text-white`}>{topicTitle}</h3>
          <p className={`text-lg ${styles.description} mt-1 group-hover:text-white/90`}>{topicDescription}</p>
        </div>
      </div>
      {isHovered && (
        <div className="absolute top-4 right-4 text-sky-400 group-hover:text-white opacity-70">
          <SpeakerWaveIcon className="h-6 w-6" />
        </div>
      )}
    </Link>
  );
};

const FunZoneCard = () => {
    const { t, lang } = useTranslation();
    const [isHovered, setIsHovered] = useState(false);
    const title = t('funZone_card_title');
    const description = t('funZone_card_description');

    const handleMouseEnter = () => {
        setIsHovered(true);
        speak(`${title}. ${description}`, lang);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        cancelSpeech();
    };

  return (
    <Link 
      to="/fun-zone" 
      className="group relative block bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 transform"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex items-center gap-6">
        <div className="bg-white/20 text-white p-4 rounded-full">
          <SparklesIcon className="h-10 w-10" />
        </div>
        <div>
          <h3 className="text-3xl font-bold text-white">{title}</h3>
          <p className="text-xl text-white/90 mt-1">{description}</p>
        </div>
      </div>
      {isHovered && (
        <div className="absolute top-4 right-4 text-white opacity-70">
          <SpeakerWaveIcon className="h-6 w-6" />
        </div>
      )}
    </Link>
  );
};

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-sky-900 tracking-tight mb-4">
        {t('home_welcome')} <span className="text-gradient">{t('home_techGuide')}</span>
      </h1>
      <p className="max-w-3xl mx-auto text-xl text-sky-700 mb-12 animate-slide-in-up" style={{ animationDelay: '100ms' }}>
        {t('home_description')}
      </p>

      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-sky-900 tracking-tight text-left mb-6 animate-slide-in-up" style={{ animationDelay: '200ms' }}>{t('home_learnBasics')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {GUIDE_TOPICS.map((topic, index) => (
            <div key={topic.id} className="animate-slide-in-up" style={{ animationDelay: `${300 + index * 100}ms` }}>
              <GuideCard topic={topic} />
            </div>
          ))}
        </div>
      </div>
      
      <div className="max-w-5xl mx-auto mt-20">
         <h2 className="text-3xl font-bold text-sky-900 tracking-tight text-left mb-6 animate-slide-in-up" style={{ animationDelay: '700ms' }}>{t('home_relaxAndFun')}</h2>
         <div className="animate-slide-in-up" style={{ animationDelay: '800ms' }}>
            <FunZoneCard />
         </div>
      </div>

    </div>
  );
}