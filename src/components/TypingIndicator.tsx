import React from 'react';

interface TypingIndicatorProps {
  avatarUrl?: string;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  avatarUrl = '/assets/images/hostAvatar.png'
}) => {
  return (
    <div className="flex items-end gap-2.5 my-2 animate-fadeIn">
      {/* Host Avatar */}
      <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-slate-100 border border-slate-200/80 shadow-xs">
        <img
          src={avatarUrl}
          alt="Atendente"
          className="w-full h-full object-cover"
          onError={(e) => {
            // fallback if avatar fails
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>

      {/* Typing Bubble */}
      <div className="bg-[#F7F8FF] border border-[#E9ECF8] text-[#303235] px-4 py-3 rounded-2xl rounded-bl-xs shadow-xs flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#8A90A2] animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-2 h-2 rounded-full bg-[#8A90A2] animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-2 h-2 rounded-full bg-[#8A90A2] animate-bounce"></span>
        <span className="text-xs text-slate-400 font-normal ml-1">digitando...</span>
      </div>
    </div>
  );
};
