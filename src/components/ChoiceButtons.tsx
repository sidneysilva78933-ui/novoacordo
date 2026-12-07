import React from 'react';
import { ActiveChoiceState } from '../hooks/useFlowEngine';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface ChoiceButtonsProps {
  activeChoices: ActiveChoiceState;
  onSelect: (item: { id: string; content: string; outgoingEdgeId?: string; redirectUrl?: string }) => void;
}

export const ChoiceButtons: React.FC<ChoiceButtonsProps> = ({ activeChoices, onSelect }) => {
  return (
    <div className="bg-white/90 backdrop-blur-xs border-t border-slate-200 px-4 py-3 sm:px-6 shadow-sm">
      <div className="max-w-xl mx-auto flex flex-col gap-2.5">
        {activeChoices.items.map((item) => {
          if (item.redirectUrl) {
            return (
              <a
                key={item.id}
                href={item.redirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onSelect(item)}
                className="w-full group px-5 py-3.5 text-white font-medium text-[15px] rounded-xl bg-[#d31279] hover:bg-[#b80f68] active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer no-underline text-center"
              >
                <CheckCircle2 className="w-4 h-4 opacity-80 group-hover:opacity-100 transition-opacity shrink-0" />
                <span className="font-semibold tracking-wide text-center">{item.content}</span>
                <ArrowRight className="w-4 h-4 ml-1 opacity-70 group-hover:translate-x-1 group-hover:opacity-100 transition-all shrink-0" />
              </a>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className="w-full group px-5 py-3.5 text-white font-medium text-[15px] rounded-xl bg-[#d31279] hover:bg-[#b80f68] active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 opacity-80 group-hover:opacity-100 transition-opacity shrink-0" />
              <span className="font-semibold tracking-wide text-center">{item.content}</span>
              <ArrowRight className="w-4 h-4 ml-1 opacity-70 group-hover:translate-x-1 group-hover:opacity-100 transition-all shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
