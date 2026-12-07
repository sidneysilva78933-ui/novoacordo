import React from 'react';
import { RedirectState } from '../hooks/useFlowEngine';
import { ExternalLink, RotateCcw, ShieldCheck, CheckCircle } from 'lucide-react';

interface RedirectBannerProps {
  redirectState: RedirectState;
  onRestart: () => void;
}

export const RedirectBanner: React.FC<RedirectBannerProps> = ({ redirectState, onRestart }) => {
  return (
    <div className="my-4 p-5 bg-gradient-to-br from-emerald-50 via-teal-50 to-white border border-emerald-200 rounded-2xl shadow-sm text-slate-800">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
          <CheckCircle className="w-6 h-6" />
        </div>
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-slate-900">
              Fluxo Conversacional Concluído
            </h3>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              Etapa Final
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Todas as etapas do fluxo do Typebot foram executadas com sucesso. A ação final configurada no JSON é um redirecionamento para o checkout externo:
          </p>

          {/* URL preview box */}
          <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-700 break-all flex items-center justify-between gap-2">
            <span>{redirectState.url}</span>
          </div>

          {/* Action buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <a
              href={redirectState.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#27a05d] hover:bg-[#20884e] text-white text-xs sm:text-sm font-medium transition-colors shadow-xs"
            >
              <span>Acessar Link Externo</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-slate-500" />
              <span>Reiniciar Atendimento</span>
            </button>
          </div>

          {/* Integrity Note */}
          <div className="pt-2 flex items-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Demonstração independente. Nenhum dado pessoal foi transmitido ou persistido.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
