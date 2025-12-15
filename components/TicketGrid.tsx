import React, { memo } from 'react';
import { Ticket } from '../types';

interface TicketGridProps {
  tickets: Ticket[];
  onTicketClick: (ticket: Ticket) => void;
  isScreenshotMode: boolean;
}

const TicketGrid: React.FC<TicketGridProps> = memo(({ tickets, onTicketClick, isScreenshotMode }) => {
  // Se estiver no modo print (screenshot), usa 10 colunas para caber 200 números na tela.
  // Se for modo normal de uso, mantém 5 colunas para facilitar o toque.
  const gridColumns = isScreenshotMode ? 'grid-cols-10' : 'grid-cols-5';
  const gapSize = isScreenshotMode ? 'gap-0.5' : 'gap-1 md:gap-2';
  const fontSize = isScreenshotMode ? 'text-[10px] leading-tight' : 'text-lg';
  const padding = isScreenshotMode ? 'p-0.5' : ''; // Remove padding interno no modo compacto

  return (
    <div className={`w-full mx-auto ${isScreenshotMode ? 'max-w-full px-1' : 'max-w-md p-2'}`}>
      <div className={`grid ${gridColumns} ${gapSize}`}>
        {tickets.map((ticket) => {
          const isSold = ticket.status === 'sold';
          
          return (
            <button
              key={ticket.number}
              onClick={() => onTicketClick(ticket)}
              className={`
                relative aspect-square flex items-center justify-center
                font-bold border rounded transition-colors duration-150
                shadow-sm ${fontSize} ${padding}
                ${isSold 
                  ? 'bg-white border-red-600 text-gray-400' 
                  : 'bg-yellow-100 border-yellow-600 text-yellow-900 hover:bg-yellow-200'}
              `}
            >
              {/* Number */}
              <span className={isSold ? 'opacity-40' : ''}>
                {ticket.number.toString().padStart(2, '0')}
              </span>

              {/* Red X Overlay for Sold */}
              {isSold && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <svg viewBox="0 0 24 24" className="w-full h-full text-red-600 opacity-80" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="4" y1="4" x2="20" y2="20" />
                    <line x1="20" y1="4" x2="4" y2="20" />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default TicketGrid;