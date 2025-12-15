import React, { useRef } from 'react';
import { Settings, Trash2, History, ArchiveRestore, Save, RotateCcw, AlertTriangle, Download, Upload, Check, PlayCircle, Image as ImageIcon } from 'lucide-react';
import { RaffleConfig, RaffleBackup, AppView, Ticket } from '../types';

interface SettingsViewProps {
    config: RaffleConfig;
    tickets: Ticket[];
    backups: RaffleBackup[];
    isProcessing: boolean;
    onConfigChange: (key: keyof RaffleConfig, value: string | number) => void;
    onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onRemoveImage: () => void;
    onSaveAndStart: (targetView: AppView) => void;
    onCreateBackup: (auto: boolean) => void;
    onRestoreBackup: (backup: RaffleBackup) => void;
    onDeleteBackup: (id: number) => void;
    onReset: () => void;
    onExportBackup: () => void;
    onImportBackup: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({
    config,
    tickets,
    backups,
    isProcessing,
    onConfigChange,
    onImageUpload,
    onRemoveImage,
    onSaveAndStart,
    onCreateBackup,
    onRestoreBackup,
    onDeleteBackup,
    onReset,
    onExportBackup,
    onImportBackup
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const triggerImportClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="p-4 max-w-md mx-auto pb-24">
            <h2 className="text-2xl font-black text-yellow-900 mb-6 flex items-center gap-2">
                <Settings /> Configuração
            </h2>

            <div className="space-y-4 bg-white p-6 rounded-2xl shadow-lg border border-yellow-200">

                {/* Image Upload Section */}
                <div className="border-2 border-dashed border-yellow-300 rounded-xl p-4 text-center bg-yellow-50 relative group">
                    {config.prizeImage ? (
                        <div className="relative">
                            <img src={config.prizeImage} alt="Preview" className="h-32 w-full object-cover rounded-lg mx-auto" />
                            <button
                                onClick={onRemoveImage}
                                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full shadow-lg"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ) : (
                        <label className="cursor-pointer block">
                            <ImageIcon className="mx-auto text-yellow-500 mb-2" size={32} />
                            <span className="text-sm font-bold text-yellow-700">Toque para adicionar foto do prêmio</span>
                            <input type="file" accept="image/*" onChange={onImageUpload} className="hidden" />
                        </label>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Título da Rifa</label>
                    <input
                        type="text"
                        value={config.title}
                        onChange={e => onConfigChange('title', e.target.value)}
                        className="w-full border-gray-300 rounded-lg p-2 border focus:ring-yellow-500 focus:border-yellow-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Prêmio</label>
                    <input
                        type="text"
                        value={config.prize}
                        onChange={e => onConfigChange('prize', e.target.value)}
                        className="w-full border-gray-300 rounded-lg p-2 border focus:ring-yellow-500 focus:border-yellow-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1">Chave Pix</label>
                    <input
                        type="text"
                        value={config.pixKey}
                        onChange={e => onConfigChange('pixKey', e.target.value)}
                        className="w-full border-gray-300 rounded-lg p-2 border focus:ring-yellow-500 focus:border-yellow-500"
                        placeholder="CPF, Telefone ou Aleatória"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Preço (R$)</label>
                        <input
                            type="number"
                            value={config.price}
                            onChange={e => onConfigChange('price', parseFloat(e.target.value) || 0)}
                            className="w-full border-gray-300 rounded-lg p-2 border focus:ring-yellow-500 focus:border-yellow-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Qtd. Números</label>
                        <input
                            type="number"
                            value={config.totalNumbers}
                            onChange={e => {
                                const val = parseInt(e.target.value);
                                if (!isNaN(val)) onConfigChange('totalNumbers', val);
                            }}
                            className="w-full border-gray-300 rounded-lg p-2 border focus:ring-yellow-500 focus:border-yellow-500"
                            max={1000}
                        />
                        <p className="text-xs text-gray-500 mt-1">Atual: {tickets.length} | Máximo: 1000</p>
                    </div>
                </div>

                {/* PRIMARY ACTIONS */}
                <div className="flex flex-col gap-3 mt-4">
                    <button
                        onClick={() => onSaveAndStart(AppView.AI_SHARE)}
                        disabled={isProcessing}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-4 rounded-xl shadow-lg flex justify-center gap-2 items-center text-lg active:scale-95 transition-all"
                    >
                        {isProcessing ? 'Processando...' : <><PlayCircle size={24} /> COMEÇAR COM {config.totalNumbers} NÚMEROS</>}
                    </button>

                    <button
                        onClick={() => onSaveAndStart(AppView.GRID)}
                        disabled={isProcessing}
                        className="w-full bg-yellow-100 hover:bg-yellow-200 text-yellow-800 font-bold py-3 rounded-xl flex justify-center gap-2 items-center"
                    >
                        <Check size={20} /> Apenas Salvar
                    </button>
                </div>

                {/* BACKUP SECTION */}
                <div className="pt-6 border-t mt-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                        <History size={20} /> Backups e Dados
                    </h3>

                    <div className="grid grid-cols-2 gap-2 mb-4">
                        <button
                            onClick={onExportBackup}
                            className="bg-indigo-100 text-indigo-800 font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-2 text-sm hover:bg-indigo-200"
                        >
                            <Download size={16} /> Exportar
                        </button>
                        <button
                            onClick={triggerImportClick}
                            className="bg-purple-100 text-purple-800 font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-2 text-sm hover:bg-purple-200"
                        >
                            <Upload size={16} /> Importar
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".json"
                                onChange={onImportBackup}
                                className="hidden"
                            />
                        </button>
                    </div>

                    <button
                        onClick={() => onCreateBackup(false)}
                        className="w-full bg-blue-100 hover:bg-blue-200 text-blue-800 font-bold py-2 rounded-lg mb-4 flex items-center justify-center gap-2"
                    >
                        <Save size={16} /> Criar Backup Local
                    </button>

                    {backups.length > 0 ? (
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                            {backups.map(backup => (
                                <div key={backup.id} className="bg-gray-50 p-3 rounded-lg border flex justify-between items-center text-sm">
                                    <div>
                                        <div className="font-bold text-gray-700">{backup.dateLabel}</div>
                                        <div className="text-xs text-gray-500">
                                            {backup.config.totalNumbers} nºs • {backup.autoGenerated ? 'Auto' : 'Manual'} • {backup.config.title}
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => onRestoreBackup(backup)}
                                            className="p-2 text-green-600 hover:bg-green-100 rounded"
                                            title="Restaurar"
                                        >
                                            <ArchiveRestore size={18} />
                                        </button>
                                        <button
                                            onClick={() => onDeleteBackup(backup.id)}
                                            className="p-2 text-red-400 hover:bg-red-100 rounded"
                                            title="Apagar Backup"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-400 text-center italic">Nenhum backup local encontrado.</p>
                    )}
                </div>

                {/* DANGER ZONE */}
                <div className="pt-6 border-t mt-6">
                    <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                        <div className="flex items-center gap-2 text-red-800 font-bold mb-2">
                            <AlertTriangle size={18} /> ZONA DE PERIGO
                        </div>
                        <p className="text-xs text-red-600 mb-3">
                            Cuidado! Apagar as vendas é irreversível.
                        </p>
                        <button
                            onClick={onReset}
                            disabled={isProcessing}
                            className="w-full bg-white border border-red-200 hover:bg-red-100 text-red-700 font-bold py-3 rounded-xl flex justify-center gap-2 items-center transition-colors disabled:opacity-50"
                        >
                            <RotateCcw size={20} /> Reiniciar Vendas (Zerar)
                        </button>
                    </div>
                </div>

                <div className="mt-8 text-center opacity-30 text-xs font-mono font-bold text-gray-400 pb-4">
                    jotasiete
                </div>
            </div>
        </div>
    );
};

export default SettingsView;
