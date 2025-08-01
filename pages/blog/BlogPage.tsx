
import React from 'react';
import { Link } from 'react-router-dom';
import SubPageHeader from '../../components/SubPageHeader';
import { NewspaperIcon } from '../../components/Icons';
import { useTranslation } from '../../hooks/useTranslation';

const blogTopics = [
    {
        slug: 'staying-safe-online',
        titleKey: 'blog_topic_scams_title',
        descriptionKey: 'blog_topic_scams_description',
    },
    {
        slug: 'audiobooks-and-podcasts',
        titleKey: 'blog_topic_audio_title',
        descriptionKey: 'blog_topic_audio_description',
    },
    {
        slug: 'container-gardening',
        titleKey: 'blog_topic_gardening_title',
        descriptionKey: 'blog_topic_gardening_description',
    },
    {
        slug: 'classic-movies',
        titleKey: 'blog_topic_movies_title',
        descriptionKey: 'blog_topic_movies_description',
    },
    {
        slug: 'healthy-recipes',
        titleKey: 'blog_topic_recipes_title',
        descriptionKey: 'blog_topic_recipes_description',
    }
];

export default function BlogPage() {
    const { t } = useTranslation();
    return (
        <div className="max-w-4xl mx-auto">
            <SubPageHeader title={t('blog_title')} backTo="/fun-zone" backTextKey="blog_back" />
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md">
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-sky-100">
                    <div className="flex-shrink-0 bg-purple-100 text-purple-600 p-3 rounded-full">
                       <NewspaperIcon className="h-10 w-10" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-sky-900">{t('blog_welcome')}</h2>
                        <p className="text-xl text-sky-700 mt-1">{t('blog_description')}</p>
                    </div>
                </div>

                <div className="space-y-4">
                    {blogTopics.map(topic => (
                        <Link 
                            key={topic.slug} 
                            to={`/fun-zone/blog/${topic.slug}`}
                            className="block p-6 bg-sky-50 hover:bg-sky-100 rounded-lg transition-colors group"
                        >
                            <h3 className="text-2xl font-bold text-sky-700 group-hover:text-sky-800">{t(topic.titleKey)}</h3>
                            <p className="text-lg text-slate-600 mt-1">{t(topic.descriptionKey)}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}