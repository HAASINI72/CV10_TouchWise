
import React, { useState, useEffect, useCallback } from 'react';
import SubPageHeader from '../../components/SubPageHeader';
import { FlowerIcon, SparklesIcon } from '../../components/Icons';
import { useTranslation } from '../../hooks/useTranslation';

// Game state type
type GameState = 'idle' | 'playing' | 'won' | 'lost';
type Word = { word: string; hint: string; };

// --- A component for the confetti effect ---
const Confetti = () => {
    const confettiCount = 50;
    const colors = ['#f59e0b', '#10b981', '#38bdf8', '#ec4899'];
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: confettiCount }).map((_, i) => (
                <div
                    key={i}
                    className="confetti"
                    style={{
                        left: `${Math.random() * 100}%`,
                        backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                        animationDelay: `${Math.random() * 5}s`,
                        width: `${Math.floor(Math.random() * 6) + 5}px`,
                        height: `${Math.floor(Math.random() * 10) + 10}px`,
                        transform: `rotate(${Math.random() * 360}deg)`,
                    }}
                />
            ))}
        </div>
    );
};

const MAX_GUESSES = 6;

// Keyboard component
const Keyboard = ({ guessedLetters, onGuess }: { guessedLetters: string[], onGuess: (letter: string) => void }) => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    return (
        <div className="flex flex-wrap justify-center gap-2 mt-8">
            {alphabet.map(letter => {
                const letterLower = letter.toLowerCase();
                const isGuessed = guessedLetters.includes(letterLower);
                return (
                    <button
                        key={letter}
                        onClick={() => onGuess(letterLower)}
                        disabled={isGuessed}
                        className={`w-12 h-14 sm:w-16 rounded-lg font-bold text-2xl transition-colors duration-200 
                            ${isGuessed ? 'bg-slate-300 text-slate-500' : 'bg-white hover:bg-sky-100 text-sky-700 shadow-sm'}`}
                    >
                        {letter}
                    </button>
                )
            })}
        </div>
    );
};

// Word display component
const WordDisplay = ({ word, guessedLetters }: { word: string, guessedLetters: string[] }) => (
    <div className="flex justify-center gap-2 sm:gap-4 my-8">
        {word.split('').map((letter, index) => (
            <div key={index} className="flex items-center justify-center w-12 h-16 sm:w-16 sm:h-20 bg-sky-200 rounded-lg">
                <span className="text-4xl sm:text-5xl font-bold text-sky-800 uppercase">
                    {guessedLetters.includes(letter) ? letter : ''}
                </span>
            </div>
        ))}
    </div>
);

// Main Game Component
export default function WordGuessGame() {
    const { t, get } = useTranslation();
    const [gameState, setGameState] = useState<GameState>('idle');
    const [word, setWord] = useState('');
    const [hint, setHint] = useState('');
    const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
    const [usedWordIndices, setUsedWordIndices] = useState<number[]>([]);

    const incorrectGuesses = guessedLetters.filter(letter => !word.includes(letter)).length;
    const remainingGuesses = MAX_GUESSES - incorrectGuesses;
    
    const wordList = get<Word[]>('wordGuess_words') || [];

    const startNewGame = useCallback(() => {
        if(wordList.length === 0) return;

        setGameState('playing');
        setGuessedLetters([]);
        
        let availableIndices = wordList
            .map((_, index) => index)
            .filter(index => !usedWordIndices.includes(index));

        if (availableIndices.length === 0) {
            setUsedWordIndices([]);
            availableIndices = wordList.map((_, index) => index);
        }

        const randomIndexInAvailable = Math.floor(Math.random() * availableIndices.length);
        const newWordIndex = availableIndices[randomIndexInAvailable];
        const newWord = wordList[newWordIndex];

        setWord(newWord.word.toLowerCase());
        setHint(newWord.hint);

        setUsedWordIndices(prev => [...prev, newWordIndex]);
    }, [usedWordIndices, wordList]);

    const handleGuess = (letter: string) => {
        if (gameState !== 'playing' || guessedLetters.includes(letter)) return;
        setGuessedLetters(prev => [...prev, letter]);
    };

    // Check for win/loss
    useEffect(() => {
        if (gameState !== 'playing' || !word) return;

        const allLettersGuessed = word.split('').every(letter => guessedLetters.includes(letter));
        if (allLettersGuessed) {
            setGameState('won');
            return;
        }

        if (remainingGuesses <= 0) {
            setGameState('lost');
        }

    }, [guessedLetters, word, remainingGuesses, gameState]);

    const renderGameContent = () => {
        if (gameState === 'won' || gameState === 'lost') {
            return (
                <div className="text-center py-10 relative">
                    {gameState === 'won' && <Confetti />}
                    <SparklesIcon className={`h-20 w-20 mx-auto mb-4 ${gameState === 'won' ? 'text-emerald-500' : 'text-red-500'}`} />
                    <h2 className="text-4xl font-bold text-sky-900">
                        {gameState === 'won' ? t('wordGuess_win_title') : t('wordGuess_lose_title')}
                    </h2>
                    <p className="text-2xl text-slate-600 mt-2">
                        {t('wordGuess_solution')} <span className="font-bold uppercase text-sky-600 tracking-widest">{word}</span>
                    </p>
                    <button onClick={startNewGame} className="mt-8 px-8 py-4 bg-sky-600 text-white font-bold text-xl rounded-lg hover:bg-sky-700 transition-colors">
                        {t('wordGuess_playAgain')}
                    </button>
                </div>
            );
        }

        if (gameState === 'playing') {
            return (
                <div>
                    <div className="text-center mb-6">
                        <p className="text-xl text-slate-600">{t('wordGuess_hint')}: <span className="font-semibold text-sky-800">{hint}</span></p>
                    </div>
                    <div className="flex justify-center items-center gap-4 mb-4">
                        <p className="text-xl text-slate-600">{t('wordGuess_remaining')}:</p>
                        <div className="flex items-center">
                            <FlowerIcon className="w-10 h-10 text-pink-400" petalsToShow={remainingGuesses} />
                        </div>
                    </div>
                    <WordDisplay word={word} guessedLetters={guessedLetters} />
                    <Keyboard guessedLetters={guessedLetters} onGuess={handleGuess} />
                </div>
            );
        }
        
        return (
            <div className="text-center py-20">
                <h2 className="text-4xl font-bold text-sky-900">{t('wordGuess_welcome_title')}</h2>
                <p className="text-xl text-slate-600 mt-2 max-w-2xl mx-auto">{t('wordGuess_welcome_description')}</p>
                <button onClick={startNewGame} className="mt-8 px-8 py-4 bg-sky-600 text-white font-bold text-xl rounded-lg hover:bg-sky-700 transition-colors">
                    {t('wordGuess_startGame')}
                </button>
            </div>
        );
    };

    return (
        <div className="max-w-5xl mx-auto">
            <SubPageHeader title={t('wordGuess_title')} backTo="/fun-zone" backTextKey="wordGuess_back" />
            <div className="bg-sky-100 p-6 sm:p-8 rounded-2xl shadow-inner border-2 border-sky-200">
                {renderGameContent()}
            </div>
        </div>
    );
}