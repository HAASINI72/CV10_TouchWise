
import React, { useState, useEffect } from 'react';
import SubPageHeader from '../../components/SubPageHeader';
import { SparklesIcon } from '../../components/Icons';
import { useTranslation } from '../../hooks/useTranslation';

// Type definition for a card
type Card = {
  id: number;
  type: string;
  imageUrl: string;
  alt: string;
};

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


// Card definitions with images of fruits and nature
const cardImages = [
  { type: 'apple', imageUrl: 'https://picsum.photos/seed/apple/200', alt: 'A shiny red apple' },
  { type: 'banana', imageUrl: 'https://picsum.photos/seed/bananas/200', alt: 'A bunch of yellow bananas' },
  { type: 'grapes', imageUrl: 'https://picsum.photos/seed/grapes/200', alt: 'A cluster of purple grapes' },
  { type: 'sunflower', imageUrl: 'https://picsum.photos/seed/sunflower/200', alt: 'A bright yellow sunflower' },
  { type: 'mountain', imageUrl: 'https://picsum.photos/seed/mountain/200', alt: 'A majestic mountain with a snowy peak' },
  { type: 'waterfall', imageUrl: 'https://picsum.photos/seed/waterfall/200', alt: 'A beautiful cascading waterfall' },
];


const createDeck = (): Card[] => {
  const deck: Card[] = [];
  cardImages.forEach((card, index) => {
    deck.push({ id: index * 2, ...card });
    deck.push({ id: index * 2 + 1, ...card });
  });
  return deck;
};

// Durstenfeld shuffle algorithm
const shuffle = (array: Card[]) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

export default function MemoryMatchGame() {
  const { t } = useTranslation();
  const [cards, setCards] = useState<Card[]>(shuffle(createDeck()));
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  const resetGame = () => {
    setCards(shuffle(createDeck()));
    setFlippedIndices([]);
    setMatchedPairs([]);
    setMoves(0);
  };

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [firstIndex, secondIndex] = flippedIndices;
      const firstCard = cards[firstIndex];
      const secondCard = cards[secondIndex];

      if (firstCard.type === secondCard.type) {
        setMatchedPairs(prev => [...prev, firstCard.type]);
      }

      const timeout = setTimeout(() => {
        setFlippedIndices([]);
      }, 1200);

      return () => clearTimeout(timeout);
    }
  }, [flippedIndices, cards]);

  const handleCardClick = (index: number) => {
    // Prevent clicking if two cards are already flipped, or if the card is already matched/flipped.
    if (flippedIndices.length === 2 || flippedIndices.includes(index) || matchedPairs.includes(cards[index].type)) {
      return;
    }
    setMoves(prev => prev + 1);
    setFlippedIndices(prev => [...prev, index]);
  };

  const isGameWon = matchedPairs.length === cardImages.length;

  return (
    <div className="max-w-4xl mx-auto">
      <SubPageHeader title={t('memory_title')} backTo="/fun-zone" backTextKey="memory_back" />
      
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-md relative">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <p className="text-2xl text-slate-600">{t('memory_moves')}: <span className="font-bold text-sky-600">{Math.floor(moves / 2)}</span></p>
            <button
                onClick={resetGame}
                className="px-6 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            >
                {t('memory_newGame')}
            </button>
        </div>

        {isGameWon ? (
             <div className="text-center py-16 bg-emerald-50 rounded-lg relative overflow-hidden">
                <Confetti />
                <div className="animate-slide-in-up">
                  <SparklesIcon className="h-20 w-20 text-emerald-500 mx-auto mb-4" />
                  <h2 className="text-4xl font-bold text-emerald-700">{t('memory_win_title')}</h2>
                  <p className="text-2xl text-slate-600 mt-2">
                      {t('memory_win_description', { moves: Math.floor(moves / 2) })}
                  </p>
                </div>
             </div>
        ) : (
            <div className="grid grid-cols-4 gap-4" aria-label="Memory game board">
                {cards.map((card, index) => {
                    const isFlipped = flippedIndices.includes(index) || matchedPairs.includes(card.type);
                    return (
                    <button
                        key={card.id}
                        onClick={() => handleCardClick(index)}
                        className="aspect-square rounded-lg perspective-1000 group focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
                        aria-label={t('memory_card_aria', { index: index + 1 })}
                        aria-pressed={isFlipped}
                    >
                        <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                            {/* Back side of the card (visible by default) */}
                            <div className="absolute w-full h-full backface-hidden flex items-center justify-center bg-sky-500 rounded-lg shadow-md group-hover:bg-sky-600 transition-colors">
                                <SparklesIcon className="h-10 w-10 text-sky-200"/>
                            </div>
                            {/* Front side of the card (initially hidden, revealed on flip) */}
                            <div className={`absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center rounded-lg overflow-hidden bg-white border-4 shadow-md ${matchedPairs.includes(card.type) ? 'border-emerald-400' : 'border-amber-400'}`}>
                                <img src={card.imageUrl} alt={card.alt} className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </button>
                    );
                })}
            </div>
        )}
      </div>
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
      `}</style>
    </div>
  );
}