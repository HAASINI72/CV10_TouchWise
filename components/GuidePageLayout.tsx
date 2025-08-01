
import React from 'react';
import { DownloadIcon } from './Icons';
import { useTranslation } from '../hooks/useTranslation';

interface GuidePageLayoutProps {
  title: string;
  Icon: React.FC<{ className?: string }>;
  children: React.ReactNode;
  onDownload: () => void;
  color: string;
}

const colorMap: { [key: string]: { iconBg: string; text: string; buttonBg: string; buttonHover: string; ring: string } } = {
  sky: { iconBg: 'bg-sky-100', text: 'text-sky-600', buttonBg: 'bg-sky-500', buttonHover: 'hover:bg-sky-600', ring: 'focus:ring-sky-500' },
  amber: { iconBg: 'bg-amber-100', text: 'text-amber-600', buttonBg: 'bg-amber-500', buttonHover: 'hover:bg-amber-600', ring: 'focus:ring-amber-500' },
  emerald: { iconBg: 'bg-emerald-100', text: 'text-emerald-600', buttonBg: 'bg-emerald-500', buttonHover: 'hover:bg-emerald-600', ring: 'focus:ring-emerald-500' },
  fuchsia: { iconBg: 'bg-fuchsia-100', text: 'text-fuchsia-600', buttonBg: 'bg-fuchsia-500', buttonHover: 'hover:bg-fuchsia-600', ring: 'focus:ring-fuchsia-500' },
};

const GuidePageLayout: React.FC<GuidePageLayoutProps> = ({ title, Icon, children, onDownload, color }) => {
  const styles = colorMap[color] || colorMap.sky;
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className={`${styles.iconBg} ${styles.text} p-3 rounded-full`}>
            <Icon className="h-10 w-10" />
          </div>
          <h1 className="text-4xl font-bold text-sky-900">{title}</h1>
        </div>
        <button
          onClick={onDownload}
          className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 ${styles.buttonBg} ${styles.buttonHover} text-white font-bold rounded-lg transition-colors focus:outline-none focus:ring-2 ${styles.ring} focus:ring-offset-2`}
        >
          <DownloadIcon />
          <span>{t('guide_download')}</span>
        </button>
      </div>
      <div className="space-y-12">
        {children}
      </div>
    </div>
  );
};

export default GuidePageLayout;