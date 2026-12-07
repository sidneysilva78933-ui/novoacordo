import React from 'react';
import { X, ShieldAlert, Check, Lock, Cpu } from 'lucide-react';

interface SecurityNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityNoticeModal: React.FC<SecurityNoticeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 relative text-[#303235]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1"
          title="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Aviso de Integridade e Demonstração
            </h3>
            <p className="text-xs text-slate-500">
              Simulador Educacional e Arquitetural do Typebot
            </p>
          </div>
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
          <div className="flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-800">Privacidade Absoluta de Dados:</strong>
              <p className="text-slate-600 mt-0.5">
                Nenhum CPF, nome ou dado digitado é gravado em localStorage, cookies, arquivos de log ou banco de dados. Os dados residem estritamente na memória volátil da sessão.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Cpu className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-800">Demonstração Independente:</strong>
              <p className="text-slate-600 mt-0.5">
                Esta aplicação é uma reconstituição técnica e fiel do fluxo exportado do Typebot. Não possui afiliação, representação ou vínculo oficial com a Serasa Experian nem com órgãos de proteção ao crédito.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Check className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-800">Finalidade Educacional:</strong>
              <p className="text-slate-600 mt-0.5">
                As consultas e mensagens apresentadas reproduzem literalmente a lógica contida no arquivo JSON fornecido, servindo como modelo conversacional independente.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-3 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-medium transition-colors"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
