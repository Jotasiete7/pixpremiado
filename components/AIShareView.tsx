import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon, Share } from 'lucide-react';
import { RaffleConfig, Ticket } from '../types';
import RaffleCover from './RaffleCover';
import TicketGrid from './TicketGrid';
import { generateSalesMessage } from '../services/gemini';

import CompactHeader from './CompactHeader';

interface AIShareViewProps {
    config: RaffleConfig;
    tickets: Ticket[];
    isProcessing: boolean;
    onShareImage: (elementId: string, fileName: string) => void;
}

const AIShareView: React.FC<AIShareViewProps> = ({ config, tickets, isProcessing, onShareImage }) => {
    const [generatedText, setGeneratedText] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGeminiGenerate = async () => {
        setIsGenerating(true);
        const text = await generateSalesMessage(config, tickets);
        setGeneratedText(text);
        setIsGenerating(false);
    };

    return (
        <div className="p-4 max-w-md mx-auto pb-24 space-y-8">

            {/* SECTION 1: IMAGENS */}
            <section>
                <h2 className="text-2xl font-black text-yellow-900 mb-4 flex items-center gap-2">
                    <ImageIcon className="text-yellow-600" /> Imagens para WhatsApp
                </h2>

                <div className="space-y-6">

                    {/* Card CAPA */}
                    <div className="bg-white p-4 rounded-2xl shadow-lg border border-yellow-200">
                        <p className="font-bold text-gray-700 mb-2">1. Capa da Rifa</p>
                        <div className="border rounded-xl bg-gray-50 p-2 overflow-hidden mb-3">
                            {/* Wrapper para Captura */}
                            <div id="share-cover-container" className="bg-white p-4">
                                <RaffleCover config={config} />
                            </div>
                        </div>
                        <button
                            onClick={() => onShareImage('share-cover-container', `capa-${config.title}`)}
                            disabled={isProcessing}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow flex items-center justify-center gap-2 active:scale-95 transition-all"
                        >
                            <Share size={20} /> Compartilhar Capa
                        </button>
                    </div>

                    {/* Card CARTELA */}
                    <div className="bg-white p-4 rounded-2xl shadow-lg border border-yellow-200">
                        <p className="font-bold text-gray-700 mb-2">2. Cartela de Números</p>
                        <div className="border rounded-xl bg-white p-2 overflow-hidden mb-3 max-h-[300px] overflow-y-auto">
                            {/* Wrapper para Captura */}
                            <div id="share-grid-container" className="bg-white p-2">
                                <CompactHeader config={config} />
                                <TicketGrid
                                    tickets={tickets}
                                    onTicketClick={() => { }}
                                    isScreenshotMode={true} // Força modo compacto
                                />
                            </div>
                        </div>
                        <button
                            onClick={() => onShareImage('share-grid-container', `cartela-${config.title}`)}
                            disabled={isProcessing}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow flex items-center justify-center gap-2 active:scale-95 transition-all"
                        >
                            <Share size={20} /> Compartilhar Cartela
                        </button>
                    </div>

                </div>
            </section>

            {/* SECTION 2: TEXTO IA */}
            <section className="pt-6 border-t border-yellow-300/50">
                <h2 className="text-2xl font-black text-yellow-900 mb-4 flex items-center gap-2">
                    <Sparkles className="text-purple-600" /> Texto Inteligente
                </h2>

                <div className="bg-white p-6 rounded-2xl shadow-lg border border-purple-100">
                    {!generatedText ? (
                        <button
                            onClick={handleGeminiGenerate}
                            disabled={isGenerating}
                            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-3"
                        >
                            {isGenerating ? (
                                <>Gerando...</>
                            ) : (
                                <><Sparkles /> Gerar Texto de Vendas</>
                            )}
                        </button>
                    ) : (
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                            <textarea
                                className="w-full h-64 p-4 border rounded-xl bg-gray-50 text-sm font-mono"
                                value={generatedText}
                                onChange={(e) => setGeneratedText(e.target.value)}
                            ></textarea>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(generatedText);
                                        alert("Copiado!");
                                    }}
                                    className="flex-1 bg-green-500 text-white font-bold py-3 rounded-xl shadow hover:bg-green-600"
                                >
                                    Copiar Texto
                                </button>
                                <button
                                    onClick={() => setGeneratedText('')}
                                    className="px-4 bg-gray-200 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-300"
                                >
                                    Voltar
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default AIShareView;
