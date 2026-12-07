import React from 'react';
import { ArrowDown, Zap } from 'lucide-react';

interface FeiraoOfferCardProps {
  onNegotiate?: () => void;
}

export const FeiraoOfferCard: React.FC<FeiraoOfferCardProps> = ({ onNegotiate }) => {
  return (
    <div className="w-full max-w-[360px] sm:max-w-[400px] mx-auto p-1.5 sm:p-2 bg-[#d31279] rounded-[24px] shadow-lg animate-fadeIn transition-transform duration-300 hover:scale-[1.01]">
      <div className="bg-white rounded-[18px] overflow-hidden p-4 sm:p-5 flex flex-col items-center">
        {/* Header Ribbon: OFERTA LENDÁRIA DO FEIRÃO */}
        <div className="w-full bg-[#d31279] text-white py-2 px-3 rounded-xl text-center shadow-xs">
          <span className="font-extrabold text-xs sm:text-sm tracking-wide uppercase">
            OFERTA LENDÁRIA DO{' '}
            <span className="text-[#FFE600] drop-shadow-xs font-black">
              FEIRÃO
            </span>
          </span>
        </div>

        {/* Pricing & Brand Grid */}
        <div className="w-full mt-4 flex items-center justify-between gap-3">
          {/* Left Column: Values */}
          <div className="flex flex-col text-left">
            <span className="text-xs sm:text-sm text-slate-500 font-medium">
              De <span className="line-through">R$ 4.983,52</span> por
            </span>
            <span className="text-2xl sm:text-3xl font-black text-[#00A859] tracking-tight leading-tight">
              R$ 47,90
            </span>
            <span className="text-[11px] text-slate-400 font-medium mt-0.5">
              Dívida negativada
            </span>
          </div>

          {/* Right Column: Serasa Logo Badge */}
          <div className="bg-[#d31279] text-white px-3.5 py-3 rounded-2xl flex items-center gap-1.5 shadow-xs shrink-0">
            {/* Serasa icon grid of squares */}
            <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5 shrink-0">
              <span className="w-1.5 h-1.5 bg-white rounded-[2px]" />
              <span className="w-1.5 h-1.5 bg-white/70 rounded-[2px]" />
              <span className="w-1.5 h-1.5 bg-white/90 rounded-[2px]" />
              <span className="w-1.5 h-1.5 bg-white rounded-[2px]" />
            </div>
            <span className="font-bold text-base sm:text-lg tracking-tight font-sans">
              serasa
            </span>
            <span className="text-[8px] -mt-2 -ml-0.5 opacity-80">™</span>
          </div>
        </div>

        {/* Badges Row */}
        <div className="w-full mt-4 flex items-center justify-start gap-1.5 sm:gap-2 flex-wrap">
          {/* Discount Pill */}
          <span className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full bg-[#a855f7] text-white text-[11px] font-bold shadow-2xs">
            <ArrowDown className="w-3 h-3 stroke-[3]" />
            <span>90%</span>
          </span>

          {/* Pix Pill */}
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-slate-300 text-slate-700 text-[11px] font-medium bg-slate-50/50">
            <svg
              className="w-3.5 h-3.5 text-[#32BCAD]"
              viewBox="0 0 512 512"
              fill="currentColor"
            >
              <path d="M112.5 124.7l124.7 124.7c4.7 4.7 12.3 4.7 17 0l124.7-124.7c47.8 47.8 47.8 125.3 0 173.1L254.2 422.5c-4.7 4.7-12.3 4.7-17 0L112.5 297.8c-47.8-47.8-47.8-125.3 0-173.1z" />
            </svg>
            <span>Pague com Pix</span>
          </span>

          {/* Parcela Pill */}
          <span className="inline-flex items-center px-2.5 py-1 rounded-full border border-slate-300 text-slate-700 text-[11px] font-medium bg-slate-50/50">
            À vista
          </span>
        </div>

        {/* NEGOCIAR CTA Button */}
        <button
          type="button"
          onClick={onNegotiate}
          className="w-full sm:w-4/5 mt-4 py-2.5 px-6 rounded-xl bg-[#d31279] hover:bg-[#b80f68] active:scale-98 text-white font-extrabold text-sm sm:text-base tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Zap className="w-4 h-4 fill-white" />
          <span>NEGOCIAR</span>
        </button>
      </div>
    </div>
  );
};
