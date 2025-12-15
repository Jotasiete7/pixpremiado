import React from 'react';
import { RaffleConfig } from '../types';

interface CompactHeaderProps {
    config: RaffleConfig;
}

const CompactHeader: React.FC<CompactHeaderProps> = ({ config }) => (
    <div className="text-center py-2 px-2 bg-yellow-500 text-white mb-2 shadow-md">
        <h1 className="text-xl font-black uppercase leading-tight">{config.title}</h1>
        <div className="flex justify-center items-center gap-4 text-xs font-bold mt-1">
            <span className="bg-white text-yellow-900 px-2 py-0.5 rounded-md">Prêmio: {config.prize}</span>
            <span className="bg-white text-yellow-900 px-2 py-0.5 rounded-md">R$ {Number(config.price).toFixed(2)}</span>
        </div>
    </div>
);

export default CompactHeader;
