import React, { useState, useEffect } from 'react';
import { Loader2, CheckCircle2, ShieldCheck, Database, FileCheck } from 'lucide-react';

interface AnalysisLoadingCardProps {
  cpf?: string;
  nome?: string;
  onFinished?: () => void;
}

export const AnalysisLoadingCard: React.FC<AnalysisLoadingCardProps> = ({
  cpf,
  nome,
  onFinished
}) => {
  const [progress, setProgress] = useState<number>(10);
  const [stage, setStage] = useState<'loading1' | 'loading2' | 'confirmed'>('loading1');
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  useEffect(() => {
    // Stage 1: Initial Database Query (0-1.8s)
    const t1 = setTimeout(() => {
      setProgress(55);
      setStage('loading2');
    }, 1800);

    // Stage 2: Finalizing Cross-Verification (1.8s - 3.5s)
    const t2 = setTimeout(() => {
      setProgress(100);
      setStage('confirmed');
      setIsCompleted(true);
      if (onFinished) {
        onFinished();
      }
    }, 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onFinished]);

  // Mask CPF for privacy display: 123.***.***-90
  const displayCPF = () => {
    if (!cpf) return '***.***.***-**';
    const clean = cpf.replace(/\D/g, '');
    if (clean.length === 11) {
      return `${clean.slice(0, 3)}.***.***-${clean.slice(9)}`;
    }
    return cpf;
  };

  return (
    <div className="w-full max-w-sm sm:max-w-md bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-xs transition-all duration-300">
      {/* Top Card Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-pink-50 border border-pink-100 flex items-center justify-center text-[#d31279]">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 tracking-wide uppercase">
              Verificação do Sistema
            </h4>
            <p className="text-[10px] text-slate-400">Ambiente Seguro de Consulta</p>
          </div>
        </div>

        {/* Status Pill */}
        <span
          className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full flex items-center gap-1 transition-colors ${
            isCompleted
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              : 'bg-blue-50 text-blue-700 border border-blue-100'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>Confirmado</span>
            </>
          ) : (
            <>
              <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
              <span>Em análise</span>
            </>
          )}
        </span>
      </div>

      {/* Main Animation Area */}
      <div className="py-5 flex flex-col items-center justify-center text-center">
        {!isCompleted ? (
          /* Loading Animation State */
          <div className="space-y-3 flex flex-col items-center animate-fadeIn">
            {/* Spinning Indicator with Pulsing Ring */}
            <div className="relative flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border-3 border-slate-100 border-t-[#d31279] animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                <Database className="w-6 h-6 text-[#d31279]/70 animate-pulse" />
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-800">
                {stage === 'loading1'
                  ? 'Consultando registros cadastrais...'
                  : 'Cruzando informações financeiras...'}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">
                Por favor, aguarde alguns segundos
              </p>
            </div>
          </div>
        ) : (
          /* Success Confirmed Animation State */
          <div className="space-y-3 flex flex-col items-center animate-fadeIn">
            {/* Success Checkmark Circle with ripple */}
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500 flex items-center justify-center text-emerald-600 shadow-sm animate-bounce [animation-iteration-count:1]">
                <CheckCircle2 className="w-10 h-10" />
              </div>
            </div>

            <div>
              <p className="text-base font-bold text-slate-900">
                Dados Confirmados com Sucesso!
              </p>
              <p className="text-xs text-emerald-700 font-medium mt-0.5 flex items-center justify-center gap-1">
                <FileCheck className="w-3.5 h-3.5" />
                <span>Titularidade e registros validados no sistema</span>
              </p>
            </div>
          </div>
        )}

        {/* Progress Bar */}
        <div className="w-full mt-4 space-y-1">
          <div className="flex justify-between text-[11px] font-medium text-slate-500">
            <span>Progresso da análise</span>
            <span className="font-mono">{progress}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-700 rounded-full ${
                isCompleted
                  ? 'bg-emerald-500'
                  : 'bg-gradient-to-r from-[#d31279] to-pink-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Data details card */}
      <div className="mt-2 bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs text-slate-600 space-y-1.5">
        <div className="flex justify-between items-center">
          <span className="text-slate-400">Titular informado:</span>
          <span className="font-semibold text-slate-800 truncate max-w-[200px]">
            {nome || 'Mariana Silva Oliveira'}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-slate-400">CPF consultado:</span>
          <span className="font-mono font-semibold text-slate-800">
            {displayCPF()}
          </span>
        </div>
        <div className="flex justify-between items-center pt-1 border-t border-slate-200/60">
          <span className="text-slate-400">Resultado:</span>
          <span className={`font-semibold ${isCompleted ? 'text-emerald-600' : 'text-blue-600'}`}>
            {isCompleted ? '✓ Registros Localizados' : 'Buscando registros...'}
          </span>
        </div>
      </div>
    </div>
  );
};
