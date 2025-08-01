
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { ChatBubbleIcon, CloseIcon, SendIcon, SparklesIcon } from './Icons';
import { useTranslation } from '../hooks/useTranslation';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface Message {
    role: 'user' | 'model';
    text: string;
}

export default function AIAssistantWidget() {
    const { t, lang } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Re-initialize chat when language changes
    useEffect(() => {
        const languageName = lang === 'hi' ? 'Hindi' : lang === 'kn' ? 'Kannada' : 'English';
        const systemInstruction = `You are the TouchWise assistant, a friendly, patient, and encouraging AI assistant for seniors. Your goal is to help users with technology questions or just have a pleasant chat. Use simple, clear language and avoid technical jargon. Always be supportive and kind. Keep your answers concise and easy to understand. You must respond in the ${languageName} language.`;
        
        const chatInstance = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: systemInstruction
            }
        });
        setChat(chatInstance);
        setMessages([{ role: 'model', text: t('ai_assistant_greeting') }]);
    }, [lang, t]);

    // Effect for auto-scrolling
    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isLoading, isOpen]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading || !chat) return;

        const newUserMessage: Message = { role: 'user', text: userInput };
        setMessages(prev => [...prev, newUserMessage]);
        const currentInput = userInput;
        setUserInput('');
        setIsLoading(true);

        try {
            const responseStream = await chat.sendMessageStream({ message: currentInput });
            
            setIsLoading(false);
            let currentResponse = '';
            setMessages(prev => [...prev, { role: 'model', text: '' }]);

            for await (const chunk of responseStream) {
                currentResponse += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1].text = currentResponse;
                    return newMessages;
                });
            }
        } catch (err) {
            console.error("AI Assistant Error:", err);
            const errorMessage = t('ai_assistant_error');
            setMessages(prev => [...prev, { role: 'model', text: errorMessage }]);
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Chat Widget Window */}
            <div className={`fixed bottom-24 right-4 sm:right-8 w-[calc(100%-2rem)] max-w-md bg-white rounded-2xl shadow-2xl z-40 transition-all ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}>
                <header className="flex items-center justify-between p-4 border-b border-sky-100">
                    <div className="flex items-center gap-3">
                        <SparklesIcon className="h-8 w-8 text-sky-500" />
                        <h3 className="text-xl font-bold text-sky-900">{t('ai_assistant_title')}</h3>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="p-2 rounded-full hover:bg-sky-100 text-slate-500 hover:text-sky-800" aria-label={t('ai_assistant_close')}>
                        <CloseIcon className="h-6 w-6" />
                    </button>
                </header>

                <div className="h-96 overflow-y-auto p-4 space-y-4 bg-sky-50">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-2xl text-lg shadow-sm ${msg.role === 'user' ? 'bg-sky-600 text-white rounded-br-none' : 'bg-white text-slate-800 rounded-bl-none'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="max-w-[80%] p-3 rounded-2xl bg-white text-slate-800 rounded-bl-none flex items-end gap-2 shadow-sm">
                                <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSendMessage} className="p-4 border-t border-sky-100 flex items-center gap-2 bg-white">
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder={t('ai_assistant_placeholder')}
                        className="w-full px-4 py-2 text-lg bg-sky-100 rounded-full border-transparent focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                        aria-label={t('ai_assistant_placeholder')}
                        disabled={isLoading}
                    />
                    <button type="submit" className="flex-shrink-0 w-12 h-12 bg-sky-600 text-white rounded-full flex items-center justify-center hover:bg-sky-700 disabled:bg-slate-400 transition-colors" aria-label={t('ai_assistant_send')} disabled={isLoading || !userInput.trim()}>
                        <SendIcon className="h-6 w-6" />
                    </button>
                </form>
            </div>

            {/* Floating Action Button */}
            <button
                onClick={() => setIsOpen(prev => !prev)}
                className="fixed bottom-6 right-4 sm:right-8 w-16 h-16 bg-sky-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-sky-700 z-50 transition-all hover:scale-110"
                aria-label={isOpen ? t('ai_assistant_close_fab') : t('ai_assistant_open')}
            >
                {isOpen ? <CloseIcon className="h-8 w-8" /> : <ChatBubbleIcon className="h-8 w-8" />}
            </button>
        </>
    );
}