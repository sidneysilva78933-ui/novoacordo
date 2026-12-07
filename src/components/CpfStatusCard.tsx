import React, { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Building2,
  Phone,
  CreditCard,
  ShieldAlert,
  ArrowDownCircle,
  TrendingDown
} from 'lucide-react';

interface CpfStatusCardProps {
  cpf?: string;
  nome?: string;
}

export const CpfStatusCard: React.FC<CpfStatusCardProps> = ({ cpf, nome }) => {
  const [showDetails, setShowDetails] = useState<boolean>(false);

  // Mask CPF for privacy display
  const displayCPF = () => {
    if (!cpf) return '604.862.833-13';
    const clean = cpf.replace(/\D/g, '');
    if (clean.length === 11) {
      return `${clean.slice(0, 3)}.${clean.slice(3, 6)}.${clean.slice(6, 9)}-${clean.slice(9)}`;
    }
    return cpf;
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md bg-white border border-rose-200/90 rounded-2xl overflow-hidden shadow-xs animate-fadeIn">
      {/* Alert Header Ribbon */}
      <div className="bg-gradient-to-r from-rose-600 via-rose-500 to-red-600 px-4 py-2.5 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-white" />
          <span className="text-xs font-bold tracking-wider uppercase">
            Consulta Cadastral • Serasa
          </span>
        </div>
        <span className="text-[10px] font-semibold bg-white/20 px-2 py-0.5 rounded-full backdrop-blur-xs">
          Restrição Ativa
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Person & Status Summary */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
              Titular Consultado
            </p>
            <h4 className="text-sm font-bold text-slate-900 truncate max-w-[200px]">
              {nome || 'Mariana Silva Oliveira'}
            </h4>
            <p className="text-xs font-mono text-slate-600 mt-0.5">
              CPF: {displayCPF()}
            </p>
          </div>

          {/* Big Status Badge */}
          <div className="text-right">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
              NEGATIVADO
            </span>
            <p className="text-[10px] text-rose-600 font-medium mt-1">
              Pendências ativas
            </p>
          </div>
        </div>

        {/* Score & Debt Gauge */}
        <div className="bg-rose-50/70 border border-rose-100 rounded-xl p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-600 font-medium flex items-center gap-1">
              <TrendingDown className="w-3.5 h-3.5 text-rose-600" />
              Impacto no Score:
            </span>
            <span className="font-bold text-rose-700">Risco Alto • Restrição Comercial</span>
          </div>

          {/* Visual Scale bar */}
          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden flex">
            <div className="w-[32%] bg-rose-500 h-full rounded-l-full" />
            <div className="w-[38%] bg-amber-300 h-full opacity-40" />
            <div className="w-[30%] bg-emerald-300 h-full opacity-40 rounded-r-full" />
          </div>

          <div className="flex justify-between text-[10px] text-slate-400 font-medium pt-0.5">
            <span className="text-rose-600 font-bold">Faixa Atual (Crítica)</span>
            <span>Regular</span>
            <span>Excelente</span>
          </div>
        </div>

        {/* Summary Value Banner */}
        <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-100/80 text-rose-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 font-medium">Faixa total de débitos:</p>
              <p className="text-sm font-bold text-slate-900">
                R$ 898,74 a R$ 9.742,94
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-rose-700 bg-rose-100/60 px-2 py-0.5 rounded">
            3 débitos
          </span>
        </div>

        {/* Interactive Accordion to View Detailed Items */}
        <div className="border border-slate-200 rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowDetails((prev) => !prev)}
            className="w-full px-3.5 py-2.5 bg-slate-50 hover:bg-slate-100 transition-colors flex items-center justify-between text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              <ArrowDownCircle className="w-3.5 h-3.5 text-slate-500" />
              {showDetails ? 'Ocultar apontamentos' : 'Ver apontamentos no sistema (3)'}
            </span>
            {showDetails ? (
              <ChevronUp className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {showDetails && (
            <div className="p-3 bg-white space-y-2 border-t border-slate-200 text-xs text-slate-600 animate-fadeIn">
              {/* Item 1 */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50/80">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-800">Instituição Financeira / Cartão</p>
                    <p className="text-[10px] text-slate-400">Contrato em atraso</p>
                  </div>
                </div>
                <span className="font-bold text-slate-800">R$ 4.820,10</span>
              </div>

              {/* Item 2 */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50/80">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-800">Telefonia & Internet Móvel</p>
                    <p className="text-[10px] text-slate-400">Faturas pendentes</p>
                  </div>
                </div>
                <span className="font-bold text-slate-800">R$ 1.240,50</span>
              </div>

              {/* Item 3 */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50/80">
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-800">Crédito Comercial / Varejo</p>
                    <p className="text-[10px] text-slate-400">Carnê / Financiamento</p>
                  </div>
                </div>
                <span className="font-bold text-slate-800">R$ 3.682,34</span>
              </div>
            </div>
          )}
        </div>

        {/* Opportunity Footer Note */}
        <div className="pt-1 text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
          <span>
            <strong>Acordo disponível:</strong> Este CPF está apto a receber até 99% de desconto no Feirão.
          </span>
        </div>
      </div>
    </div>
  );
};
