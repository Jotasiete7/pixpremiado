import React from 'react';
import { RaffleConfig } from '../types';

interface GridHeaderProps {
    config: RaffleConfig;
    ticketsCount: number;
}

const GridHeader: React.FC<GridHeaderProps> = ({ config, ticketsCount }) => (
    <div className="text-center py-6 px-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border-2 border-yellow-600 inline-block min-w-[80%] max-w-md mx-auto relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-yellow-600"></div>
            <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tight mb-1 break-words">{config.title}</h1>
            <div className="text-red-600 font-black text-xl mb-2 uppercase break-words">{config.prize}</div>
            <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-bold text-gray-700">
                <span className="bg-yellow-100 px-3 py-1 rounded-full border border-yellow-300">
                    R$ {Number(config.price).toFixed(2)}
                </span>
                <span className="bg-gray-100 px-3 py-1 rounded-full border border-gray-300">
                    {ticketsCount} Números
                </span>
            </div>
            {config.pixKey && (
                <div className="mt-3 text-sm bg-gray-50 py-1 px-2 rounded border border-dashed border-gray-400 font-mono text-gray-600 break-all">
                    PIX: {config.pixKey}
                </div>
            )}
        </div>
    </div>
);

export default GridHeader;
