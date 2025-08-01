
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from './Icons';
import { useTranslation } from '../hooks/useTranslation';

interface SubPageHeaderProps {
  title: string;
  backTo: string;
  backTextKey: string;
  children?: React.ReactNode;
}

const SubPageHeader: React.FC<SubPageHeaderProps> = ({ title, backTo, backTextKey, children }) => {
  const { t } = useTranslation();
  return (
    <div className="mb-8">
      <Link to={backTo} className="inline-flex items-center gap-2 text-lg text-sky-600 hover:text-sky-800 font-semibold mb-4 transition-colors animate-slide-in-up" style={{ animationDelay: '50ms' }}>
        <ArrowLeftIcon />
        {t(backTextKey)}
      </Link>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-slide-in-up" style={{ animationDelay: '150ms' }}>
        <h1 className="text-4xl font-bold text-sky-900">{title}</h1>
        {children}
      </div>
    </div>
  );
};

export default SubPageHeader;