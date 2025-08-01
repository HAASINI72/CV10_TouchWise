
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

import SubPageHeader from '../../components/SubPageHeader';
import { SparklesIcon, CheckCircleIcon, CloseIcon } from '../../components/Icons';
import { useTranslation } from '../../hooks/useTranslation';
import { useLanguage } from '../../context/LanguageContext';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Type definitions
type GameState = 'category-select' | 'loading' | 'playing' | 'answered' | 'finished';
interface TriviaQuestion {
    question: string;
    options: string[];
    correctAnswerIndex: number;
}

const triviaCategories = [
    { id: 'history', titleKey: 'trivia_category_history' },
    { id: 'science', titleKey: 'trivia_category_science' },
    { id: 'art', titleKey: 'trivia_category_art' },
    { id: 'general', titleKey: 'trivia_category_general' },
];

// --- Main Game Component ---
export default function TriviaGame() {
    const { t } = useTranslation();
    const { lang } = useLanguage();
    const [gameState, setGameState] = useState<GameState>('category-select');
    const [questionData, setQuestionData] = useState<TriviaQuestion | null>(null);
    const [score, setScore] = useState(0);
    const [questionCount, setQuestionCount] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    const TOTAL_QUESTIONS = 5;

    const fetchQuestion = useCallback(async (category: string) => {
        setGameState('loading');
        setError(null);
        setSelectedAnswer(null);
        
        try {
            const languageName = lang === 'hi' ? 'Hindi' : lang === 'kn' ? 'Kannada' : 'English';
            const prompt = `Generate an easy-level trivia question about ${category} for a senior citizen. The question should be interesting and not too obscure. Provide 4 multiple-choice options, one of which is correct. You MUST respond in the ${languageName} language.`;

            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            question: { type: Type.STRING },
                            options: {
                                type: Type.ARRAY,
                                items: { type: Type.STRING }
                            },
                            correctAnswerIndex: { type: Type.INTEGER }
                        },
                        required: ['question', 'options', 'correctAnswerIndex']
                    }
                }
            });
            
            const responseText = response.text.trim();
            const parsed = JSON.parse(responseText) as TriviaQuestion;

            if (parsed.options.length !== 4) {
                throw new Error("AI did not return 4 options.");
            }

            setQuestionData(parsed);
            setGameState('playing');
        } catch (err) {
            console.error("Trivia Question Generation Error:", err);
            setError(t('trivia_error_fetch'));
            setGameState('category-select');
        }
    }, [lang, t]);

    const handleAnswerSelect = (index: number) => {
        if (gameState !== 'playing') return;
        
        setSelectedAnswer(index);
        if (index === questionData?.correctAnswerIndex) {
            setScore(s => s + 1);
        }
        setGameState('answered');
        setQuestionCount(c => c + 1);
    };

    const handleNext = () => {
        if (questionCount >= TOTAL_QUESTIONS) {
            setGameState('finished');
        } else {
            setGameState('category-select'); // Let them pick a new category for the next question
        }
    };
    
    const restartGame = () => {
        setScore(0);
        setQuestionCount(0);
        setQuestionData(null);
        setError(null);
        setGameState('category-select');
    }

    const renderContent = () => {
        switch (gameState) {
            case 'category-select':
                return (
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-sky-900">{t('trivia_select_category')}</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                            {triviaCategories.map(cat => (
                                <button key={cat.id} onClick={() => fetchQuestion(t(cat.titleKey))} className="p-6 bg-white hover:bg-sky-100 rounded-lg shadow-md transition-colors text-xl font-semibold text-sky-700">
                                    {t(cat.titleKey)}
                                </button>
                            ))}
                        </div>
                         {error && <p className="mt-6 text-red-600 font-semibold">{error}</p>}
                    </div>
                );

            case 'loading':
                return (
                    <div className="flex flex-col items-center justify-center min-h-[300px] text-center">
                        <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
                        <p className="mt-4 text-xl text-slate-600 font-semibold">{t('trivia_loading')}</p>
                    </div>
                );
            
            case 'playing':
            case 'answered':
                if (!questionData) return null;
                return (
                    <div>
                        <div className="bg-sky-700 text-white p-6 rounded-t-2xl">
                            <p className="text-lg opacity-80">{t('trivia_question_number', { current: questionCount + 1, total: TOTAL_QUESTIONS })}</p>
                            <h2 className="text-2xl sm:text-3xl font-bold mt-2">{questionData.question}</h2>
                        </div>
                        <div className="p-6 grid grid-cols-1 gap-4">
                            {questionData.options.map((option, index) => {
                                const isCorrect = index === questionData.correctAnswerIndex;
                                const isSelected = index === selectedAnswer;
                                let buttonClass = 'bg-white hover:bg-sky-100 text-sky-800';
                                if (gameState === 'answered' && isSelected) {
                                    buttonClass = isCorrect ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white';
                                } else if (gameState === 'answered' && isCorrect) {
                                     buttonClass = 'bg-emerald-500 text-white';
                                }

                                return (
                                    <button 
                                        key={index}
                                        onClick={() => handleAnswerSelect(index)}
                                        disabled={gameState === 'answered'}
                                        className={`w-full text-left p-4 rounded-lg shadow-sm transition-all text-lg font-medium flex items-center justify-between ${buttonClass}`}
                                    >
                                        <span>{option}</span>
                                        {gameState === 'answered' && isSelected && (isCorrect ? <CheckCircleIcon className="h-7 w-7"/> : <CloseIcon className="h-7 w-7"/>)}
                                        {gameState === 'answered' && !isSelected && isCorrect && <CheckCircleIcon className="h-7 w-7"/>}
                                    </button>
                                )
                            })}
                        </div>
                         {gameState === 'answered' && (
                             <div className="p-6 text-center">
                                <button onClick={handleNext} className="px-8 py-3 bg-sky-600 text-white font-bold text-lg rounded-lg hover:bg-sky-700">
                                    {questionCount >= TOTAL_QUESTIONS ? t('trivia_see_results') : t('trivia_next_question')}
                                </button>
                             </div>
                         )}
                    </div>
                );

            case 'finished':
                return (
                    <div className="text-center py-10">
                        <SparklesIcon className="h-20 w-20 text-amber-500 mx-auto mb-4" />
                        <h2 className="text-4xl font-bold text-sky-900">{t('trivia_finished_title')}</h2>
                        <p className="text-2xl text-slate-600 mt-4">
                           {t('trivia_final_score', { score: score, total: TOTAL_QUESTIONS })}
                        </p>
                         <button onClick={restartGame} className="mt-8 px-8 py-4 bg-sky-600 text-white font-bold text-xl rounded-lg hover:bg-sky-700 transition-colors">
                            {t('wordGuess_playAgain')}
                        </button>
                    </div>
                );
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <SubPageHeader title={t('trivia_title')} backTo="/fun-zone" backTextKey="trivia_back" />
            <div className="bg-sky-100 rounded-2xl shadow-inner border-2 border-sky-200 overflow-hidden">
                {renderContent()}
            </div>
        </div>
    );
}