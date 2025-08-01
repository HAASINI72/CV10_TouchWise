
import React from 'react';
import GuidePageLayout from '../components/GuidePageLayout';
import { GUIDE_TOPICS } from '../data/content';
import { downloadTextFile } from '../services/download';
import { GuideSection } from '../components/GuideSection';
import { useTranslation } from '../hooks/useTranslation';

const topic = GUIDE_TOPICS.find(t => t.id === 'payments')!;

export default function PaymentsGuide() {
    const { t } = useTranslation();
    
    const generateGuideText = () => {
        let content = `${t(topic.titleKey)}\n\n`;
        content += `${t(topic.descriptionKey)}\n\n`;
        topic.guideContent.forEach(section => {
            content += `--- ${t(section.titleKey).toUpperCase()} ---\n\n`;
            section.steps.forEach(step => {
                content += `${t(step.headingKey)}\n`;
                content += `${t(step.descriptionKey)}\n\n`;
            });
            if (section.tipsKeys) {
                content += `${t('guide_tips')}:\n`;
                section.tipsKeys.forEach(tipKey => content += `- ${t(tipKey)}\n`);
                content += '\n';
            }
        });
        return content;
    };

    const handleDownload = () => {
        const textContent = generateGuideText();
        downloadTextFile(textContent, `TouchWise-${t('payments_title')}-Guide.txt`);
    };

    return (
        <GuidePageLayout title={t(topic.titleKey)} Icon={topic.Icon} onDownload={handleDownload} color={topic.color}>
           {topic.guideContent.map((section, index) => <GuideSection key={index} section={section} animationIndex={index} />)}
        </GuidePageLayout>
    );
}