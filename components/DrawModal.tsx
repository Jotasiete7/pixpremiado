import React, { useState } from 'react';
import { Ticket } from '../types';
import { Trophy, Shuffle, X, PartyPopper } from 'lucide-react';

interface DrawModalProps {
  tickets: Ticket[];
  onClose: () => void;
}

const DrawModal: React.FC<DrawModalProps> = ({ tickets, onClose }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [winner, setWinner] = useState<Ticket | null>(null);
  const [displayNumber, setDisplayNumber] = useState<number | string>('?');

  const soldTickets = tickets.filter(t => t.status === 'sold');

  const handleDraw = () => {
    if (soldTickets.length === 0) {
      alert("Nenhum número vendido para sortear!");
      return;
    }

    setIsAnimating(true);
    setWinner(null);

    // Animation loop
    let counter = 0;
    const interval = setInterval(() => {
      // Show random numbers rapidly
      const randomTicket = soldTickets[Math.floor(Math.random() * soldTickets.length)];
      setDisplayNumber(randomTicket.number);
      counter++;

      if (counter > 20) {
        clearInterval(interval);
        const finalWinner = soldTickets[Math.floor(Math.random() * soldTickets.length)];
        setWinner(finalWinner);
        setDisplayNumber(finalWinner.number);
        setIsAnimating(false);
      }
    }, 100);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>

        <div className="p-8 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mb-6 text-yellow-600">
            {winner ? <PartyPopper size={40} /> : <Trophy size={40} />}
          </div>

          <h2 className="text-2xl font-black text-gray-800 mb-2">Sorteio do Prêmio</h2>
          <p className="text-gray-500 mb-8">Participantes: {soldTickets.length}</p>

          <div className="w-40 h-40 flex items-center justify-center bg-gray-900 text-white rounded-full text-6xl font-black mb-8 border-4 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.5)]">
            {displayNumber}
          </div>

          {winner && (
            <div className="mb-6 bg-yellow-50 p-4 rounded-xl w-full border border-yellow-200">
              <p className="text-sm text-yellow-800 font-bold uppercase tracking-wider mb-1">Ganhador</p>
              <p className="text-xl font-bold text-gray-900">{winner.buyerName || 'Sem nome'}</p>
              {winner.buyerPhone && <p className="text-gray-600 text-sm">{winner.buyerPhone}</p>}
            </div>
          )}

          <button
            onClick={handleDraw}
            disabled={isAnimating}
            className={`
              w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 text-white shadow-lg transition-all
              ${isAnimating ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 active:translate-y-1'}
            `}
          >
            <Shuffle size={24} />
            {isAnimating ? 'Sorteando...' : (winner ? 'Sortear Novamente' : 'Sortear Agora')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DrawModal;