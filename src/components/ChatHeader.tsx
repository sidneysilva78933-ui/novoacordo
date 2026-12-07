import React from 'react';
import { RotateCcw, Zap, Info } from 'lucide-react';

interface ChatHeaderProps {
  avatarUrl?: string;
  isFastMode: boolean;
  onToggleFastMode: () => void;
  onRestart: () => void;
  onOpenNotice: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  avatarUrl = '/assets/images/hostAvatar.png',
  isFastMode,
  onToggleFastMode,
  onRestart,
  onOpenNotice
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs backdrop-blur-md">
      {/* Main Header Row */}
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Atendente info */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative shrink-0">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 shadow-xs bg-slate-100">
              <img
                src={avatarUrl}
                alt="Atendente Serasa"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            {/* Online Indicator */}
            <span
              className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"
              title="Online agora"
            />
          </div>

          <div className="min-w-0">
            <h1 className="font-semibold text-sm sm:text-base text-slate-900 truncate">
              Atendimento Virtual Serasa
            </h1>
            <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
              <span>●</span>
              <span>Online • Atendimento automatizado</span>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Speed Mode Toggle */}
          <button
            type="button"
            onClick={onToggleFastMode}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              isFastMode
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
            title={
              isFastMode
                ? 'Modo Rápido ativado (intervalos reduzidos)'
                : 'Padrão do JSON original (pausas e tempos fiéis)'
            }
          >
            <Zap className={`w-3.5 h-3.5 ${isFastMode ? 'text-amber-600 fill-amber-500' : 'text-slate-400'}`} />
            <span className="hidden sm:inline">
              {isFastMode ? 'Modo Rápido' : 'Tempo Realista'}
            </span>
          </button>

          {/* Restart Button */}
          <button
            type="button"
            onClick={onRestart}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
            title="Reiniciar a conversa do início"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden sm:inline">Reiniciar</span>
          </button>

          {/* Info Button */}
          <button
            type="button"
            onClick={onOpenNotice}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Ver informações sobre dados e segurança"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
