import React, { useState, useEffect } from 'react';
import { Ticket } from '../types';
import { User, Phone, CheckCircle, Trash2, X } from 'lucide-react';

interface EditTicketModalProps {
  ticket: Ticket | null;
  onClose: () => void;
  onSave: (updatedTicket: Ticket) => void;
}

const EditTicketModal: React.FC<EditTicketModalProps> = ({ ticket, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'available' | 'sold'>('available');

  useEffect(() => {
    if (ticket) {
      setName(ticket.buyerName || '');
      setPhone(ticket.buyerPhone || '');
      setStatus(ticket.status);
    }
  }, [ticket]);

  if (!ticket) return null;

  const handleSave = () => {
    onSave({
      ...ticket,
      status: status,
      buyerName: status === 'sold' ? name : undefined,
      buyerPhone: status === 'sold' ? phone : undefined,
    });
    onClose();
  };

  const handleClear = () => {
    setName('');
    setPhone('');
    setStatus('available');
    // We don't close immediately, user must hit save
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden transform transition-all scale-100">
        
        {/* Header */}
        <div className="bg-yellow-500 p-4 flex justify-between items-center text-white">
          <h3 className="text-xl font-black">Número {ticket.number}</h3>
          <button onClick={onClose} className="p-1 hover:bg-yellow-600 rounded-full">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          
          <div className="flex gap-2 justify-center mb-6">
            <button
              onClick={() => setStatus('available')}
              className={`flex-1 py-2 rounded-lg font-bold border-2 transition-colors ${
                status === 'available' 
                  ? 'bg-green-100 border-green-500 text-green-700' 
                  : 'bg-gray-50 border-gray-200 text-gray-400'
              }`}
            >
              Livre
            </button>
            <button
              onClick={() => setStatus('sold')}
              className={`flex-1 py-2 rounded-lg font-bold border-2 transition-colors ${
                status === 'sold' 
                  ? 'bg-red-100 border-red-500 text-red-700' 
                  : 'bg-gray-50 border-gray-200 text-gray-400'
              }`}
            >
              Vendido
            </button>
          </div>

          {status === 'sold' && (
            <div className="space-y-3 animate-in slide-in-from-top-2 duration-200">
              <div className="relative">
                <User className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nome do Comprador"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none"
                  autoFocus
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Telefone (Opcional)"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none"
                />
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-3">
          {status === 'sold' && (
             <button 
             onClick={handleClear}
             className="px-4 py-3 text-red-600 bg-red-50 rounded-xl font-bold hover:bg-red-100 transition-colors"
           >
             <Trash2 size={20} />
           </button>
          )}
         
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-xl font-bold shadow-md transition-transform active:scale-95"
          >
            <CheckCircle size={20} />
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTicketModal;