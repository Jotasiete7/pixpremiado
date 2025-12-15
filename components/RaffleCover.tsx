import React from 'react';
import { RaffleConfig } from '../types';
import { Image as ImageIcon } from 'lucide-react';

interface RaffleCoverProps {
  config: RaffleConfig;
}

const RaffleCover: React.FC<RaffleCoverProps> = ({ config }) => {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-none border-4 border-yellow-500 relative overflow-hidden w-full max-w-sm mx-auto">
      <div className="absolute top-0 left-0 w-full h-4 bg-yellow-500"></div>
      
      <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-2 leading-none text-center break-words">{config.title}</h1>
      
      <div className="my-6 relative group">
        {config.prizeImage ? (
          <div className="w-full bg-yellow-50 rounded-xl overflow-hidden border-2 border-yellow-100 flex items-center justify-center">
            <img 
              src={config.prizeImage} 
              alt="Prêmio" 
              className="w-full h-auto max-h-[400px] object-contain"
            />
          </div>
        ) : (
          <div className="w-full h-64 bg-yellow-100 rounded-xl flex items-center justify-center border-2 border-yellow-200 border-dashed">
            <div className="text-yellow-600 flex flex-col items-center">
              <ImageIcon size={48} className="mb-2 opacity-50" />
              <span className="font-bold opacity-50">Sem Imagem</span>
            </div>
          </div>
        )}
        
        <div className="absolute -bottom-4 -right-4 bg-red-600 text-white w-24 h-24 flex items-center justify-center rounded-full font-black text-xl shadow-lg transform rotate-12 border-4 border-white z-10">
          R$ {Number(config.price).toFixed(0)}
        </div>
      </div>

      <div className="text-2xl font-black text-yellow-600 uppercase mb-4 text-center break-words">{config.prize}</div>
      
      {config.pixKey && (
        <div className="bg-gray-900 text-white p-4 rounded-xl text-center">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Pagamento via PIX</p>
          <p className="text-lg font-mono font-bold break-all">{config.pixKey}</p>
        </div>
      )}
    </div>
  );
};

export default RaffleCover;
