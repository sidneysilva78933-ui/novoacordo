import React, { useState } from 'react';
import { ChatMessageItem } from '../types/typebot';
import { Maximize2, X, AlertCircle } from 'lucide-react';
import { AnalysisLoadingCard } from './AnalysisLoadingCard';
import { CpfStatusCard } from './CpfStatusCard';
import { FeiraoOfferCard } from './FeiraoOfferCard';

interface ChatMessageProps {
  message: ChatMessageItem;
  avatarUrl?: string;
  showAvatar?: boolean;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  avatarUrl = '/assets/images/hostAvatar.png',
  showAvatar = true
}) => {
  const isHost = message.role === 'host';
  const [imageZoomed, setImageZoomed] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [currentImgSrc, setCurrentImgSrc] = useState<string>(
    message.imageUrl || message.localFallbackUrl || ''
  );

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const handleImageError = () => {
    if (message.localFallbackUrl && currentImgSrc !== message.localFallbackUrl) {
      setCurrentImgSrc(message.localFallbackUrl);
    } else {
      setImageError(true);
    }
  };

  return (
    <div
      className={`flex items-end gap-2.5 my-2.5 transition-all duration-300 ${
        isHost ? 'justify-start' : 'justify-end'
      }`}
    >
      {/* Host Avatar */}
      {isHost && (
        <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 bg-slate-100 border border-slate-200/80 shadow-xs mb-0.5">
          {showAvatar ? (
            <img
              src={avatarUrl}
              alt="Atendente"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="w-8 h-8" />
          )}
        </div>
      )}

      {/* Bubble Container */}
      <div
        className={`${
          message.type === 'analysis' || message.type === 'cpf_status' || message.type === 'feirao_offer'
            ? 'w-full max-w-[95%] sm:max-w-[460px] p-1 bg-transparent border-0 shadow-none'
            : `max-w-[88%] sm:max-w-[75%] md:max-w-[68%] p-3.5 sm:p-4 ${
                isHost
                  ? 'bg-[#F7F8FF] border border-[#E8ECF8] text-[#303235] rounded-2xl rounded-bl-xs shadow-xs'
                  : 'bg-[#27a05d] text-white rounded-2xl rounded-br-xs shadow-xs'
              }`
        } transition-transform duration-200 text-[15px] leading-relaxed break-words`}
      >
        {/* Text Message with RichText */}
        {message.type === 'text' && (
          <div>
            {message.richText && message.richText.length > 0 ? (
              <div className="space-y-1.5">
                {message.richText.map((p, pIdx) => (
                  <p key={pIdx} className="whitespace-pre-line">
                    {(p.children || []).map((child, cIdx) =>
                      child.bold ? (
                        <strong key={cIdx} className="font-semibold text-slate-900">
                          {child.text}
                        </strong>
                      ) : (
                        <span key={cIdx}>{child.text}</span>
                      )
                    )}
                  </p>
                ))}
              </div>
            ) : (
              <p className="whitespace-pre-line">{message.plainText}</p>
            )}
          </div>
        )}

        {/* Image Message */}
        {message.type === 'image' && (
          <div className="space-y-1.5">
            {!imageError ? (
              <div className="relative group rounded-lg overflow-hidden border border-slate-200/70 bg-white shadow-xs">
                <img
                  src={currentImgSrc}
                  alt={message.imageAlt || 'Imagem do fluxo'}
                  className="w-full h-auto max-h-[380px] object-contain cursor-pointer transition-transform duration-200 group-hover:scale-[1.01]"
                  onError={handleImageError}
                  onClick={() => setImageZoomed(true)}
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => setImageZoomed(true)}
                  className="absolute bottom-2 right-2 p-1.5 bg-black/60 hover:bg-black/80 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Ampliar imagem"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-amber-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                <span>Arquivo de imagem original em recuperação: {message.imageAlt}</span>
              </div>
            )}
          </div>
        )}

        {/* Analysis Loading & Confirmation Widget */}
        {message.type === 'analysis' && (
          <div className="py-0.5">
            <AnalysisLoadingCard
              cpf={message.cpf}
              nome={message.nome}
            />
          </div>
        )}

        {/* CPF Negativado Interactive Status Card */}
        {message.type === 'cpf_status' && (
          <div className="py-0.5">
            <CpfStatusCard
              cpf={message.cpf}
              nome={message.nome}
            />
          </div>
        )}

        {/* Feirao Offer Interactive Card */}
        {message.type === 'feirao_offer' && (
          <div className="py-0.5">
            <FeiraoOfferCard
              onNegotiate={message.onAction}
            />
          </div>
        )}

        {/* Timestamp */}
        <div
          className={`text-[10px] mt-1 text-right select-none ${
            isHost ? 'text-slate-400' : 'text-emerald-100'
          }`}
        >
          {formatTime(message.timestamp)}
        </div>
      </div>

      {/* Image Zoom Modal Lightbox */}
      {imageZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setImageZoomed(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <button
              onClick={() => setImageZoomed(false)}
              className="absolute -top-10 right-0 text-white hover:text-slate-300 p-1"
              title="Fechar visualização"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={currentImgSrc}
              alt={message.imageAlt || 'Visualização ampliada'}
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
};
