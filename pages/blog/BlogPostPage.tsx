
import React, { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";
import SubPageHeader from '../../components/SubPageHeader';
import { useTranslation } from '../../hooks/useTranslation';
import { useLanguage } from '../../context/LanguageContext';

const ai = new GoogleGenAI({apiKey: process.env.API_KEY});

const blogTopicsList = [
    { slug: 'staying-safe-online', titleKey: 'blog_topic_scams_title' },
    { slug: 'audiobooks-and-podcasts', titleKey: 'blog_topic_audio_title' },
    { slug: 'container-gardening', titleKey: 'blog_topic_gardening_title' },
    { slug: 'classic-movies', titleKey: 'blog_topic_movies_title' },
    { slug: 'healthy-recipes', titleKey: 'blog_topic_recipes_title' },
];

export default function BlogPostPage() {
    const { slug } = useParams();
    const { t } = useTranslation();
    const { lang } = useLanguage();
    const [article, setArticle] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const topic = useMemo(() => blogTopicsList.find(t => t.slug === slug), [slug]);
    const topicTitle = topic ? t(topic.titleKey) : '';

    useEffect(() => {
        if (!topic) {
            setError(t('blogPost_notFound_error'));
            setIsLoading(false);
            return;
        }

        const generateArticle = async () => {
            setArticle('');
            setIsLoading(true);
            setError(null);
            try {
                const languageName = lang === 'hi' ? 'Hindi' : lang === 'kn' ? 'Kannada' : 'English';
                const prompt = `You are an expert in creating helpful and friendly content for senior citizens. Write a blog post on the topic: "${topicTitle}".
The article must be written in the ${languageName} language.
The article should be easy to read, with simple language, short sentences, and a positive, encouraging tone.
Structure the post with clear headings using markdown like '### Heading' and use bullet points with '*' for lists where appropriate.
The target audience is new to technology, so explain concepts clearly without using jargon.`;

                const responseStream = await ai.models.generateContentStream({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                });

                setIsLoading(false);
                for await (const chunk of responseStream) {
                    setArticle(prev => prev + chunk.text);
                }
            } catch (err) {
                console.error("Article Generation Error:", err);
                setError(t('blogPost_error'));
                setIsLoading(false);
            }
        };

        generateArticle();
    }, [topic, topicTitle, lang, t]);

    if (!topic && !isLoading) {
        return (
             <div className="max-w-4xl mx-auto">
                <SubPageHeader title={t('blogPost_notFound')} backTo="/fun-zone/blog" backTextKey="blogPost_back" />
                <div className="bg-white p-8 rounded-2xl shadow-md text-center">
                    <p className="text-xl text-slate-600">{error}</p>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto">
            <SubPageHeader title={topicTitle || t('blogPost_loading')} backTo="/fun-zone/blog" backTextKey="blogPost_back" />

            <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-md">
                {isLoading && (
                     <div className="flex items-center gap-4 text-slate-600">
                        <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-xl font-semibold">{t('blogPost_generating')}</p>
                    </div>
                )}
                {error && <p className="text-red-600 font-semibold">{error}</p>}
                
                <article className="prose prose-xl max-w-none text-slate-700">
                    {article.split('### ').map((part, index) => {
                        if (index === 0) return <p key={index}>{part}</p>;
                        const [heading, ...content] = part.split('\n');
                        return (
                            <React.Fragment key={index}>
                                <h3 className="font-bold text-2xl mt-8 mb-2 text-sky-900">{heading}</h3>
                                {content.join('\n').split('* ').map((item, i) => (
                                    i === 0 
                                        ? <p key={i}>{item}</p>
                                        : <li key={i} className="ml-5">{item}</li>
                                ))}
                            </React.Fragment>
                        )
                    })}
                </article>
            </div>
        </div>
    );
}