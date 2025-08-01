
import React from 'react';
import { Link } from 'react-router-dom';
import { PencilIcon, CardsIcon, NewspaperIcon, QuestionMarkCircleIcon } from '../components/Icons';
import { useTranslation } from '../hooks/useTranslation';

interface Activity {
  titleKey: string;
  descriptionKey: string;
  path: string;
  Icon: React.FC<{className?: string}>;
  color: string;
}

const activities: Activity[] = [
  {
    titleKey: 'funZone_memoryMatch_title',
    descriptionKey: 'funZone_memoryMatch_description',
    path: '/fun-zone/memory-match',
    Icon: CardsIcon,
    color: 'from-emerald-400 to-teal-500',
  },
  {
    titleKey: 'funZone_wordGuess_title',
    descriptionKey: 'funZone_wordGuess_description',
    path: '/fun-zone/word-guess',
    Icon: PencilIcon,
    color: 'from-amber-400 to-orange-500',
  },
   {
    titleKey: 'funZone_trivia_title',
    descriptionKey: 'funZone_trivia_description',
    path: '/fun-zone/trivia',
    Icon: QuestionMarkCircleIcon,
    color: 'from-sky-500 to-indigo-600',
  },
  {
    titleKey: 'funZone_blog_title',
    descriptionKey: 'funZone_blog_description',
    path: '/fun-zone/blog',
    Icon: NewspaperIcon,
    color: 'from-fuchsia-500 to-pink-600',
  },
];

const ActivityCard: React.FC<{ activity: Activity }> = ({ activity }) => {
  const { t } = useTranslation();
  return (
    <Link to={activity.path} className={`group block bg-gradient-to-br ${activity.color} rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 transform`}>
      <div className="flex items-center gap-6">
        <div className="bg-white/20 text-white p-4 rounded-full">
          <activity.Icon className="h-10 w-10" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">{t(activity.titleKey)}</h3>
          <p className="text-lg text-white/90 mt-1">{t(activity.descriptionKey)}</p>
        </div>
      </div>
    </Link>
  );
};


export default function FunZonePage() {
  const { t } = useTranslation();
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-sky-900 tracking-tight mb-4">{t('funZone_title')}</h1>
        <p className="max-w-3xl mx-auto text-xl text-sky-700">
          {t('funZone_description')}
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 max-w-4xl mx-auto">
        {activities.map((activity, index) => (
          <div key={activity.titleKey} className="animate-slide-in-up" style={{ animationDelay: `${index * 150}ms` }}>
            <ActivityCard activity={activity} />
          </div>
        ))}
      </div>
    </div>
  );
}