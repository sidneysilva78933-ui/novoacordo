import { useState, useRef, useEffect } from 'react';
import { useFlowEngine } from './hooks/useFlowEngine';
import { ChatHeader } from './components/ChatHeader';
import { ChatMessage } from './components/ChatMessage';
import { TypingIndicator } from './components/TypingIndicator';
import { ChatInput } from './components/ChatInput';
import { ChoiceButtons } from './components/ChoiceButtons';
import { RedirectBanner } from './components/RedirectBanner';
import { SecurityNoticeModal } from './components/SecurityNoticeModal';
import { ChevronDown, RefreshCw } from 'lucide-react';

export default function App() {
  const [fastMode, setFastMode] = useState<boolean>(false);
  const [isNoticeOpen, setIsNoticeOpen] = useState<boolean>(false);
  const [showScrollBottom, setShowScrollBottom] = useState<boolean>(false);

  const {
    messages,
    isTyping,
    activeInput,
    activeChoices,
    redirectState,
    startFlow,
    handleTextInputSubmit,
    handleChoiceSelect
  } = useFlowEngine({ fastMode });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages or typing state change
  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior, block: 'end' });
  };

  useEffect(() => {
    scrollToBottom('smooth');
  }, [messages, isTyping, activeInput, activeChoices, redirectState]);

  // Handle scroll detection to show "scroll to bottom" button
  const handleScroll = () => {
    if (!chatContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    const distanceFromBottom = scrollHeight - scrollTop - clientHeight;
    setShowScrollBottom(distanceFromBottom > 150);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-[#FFFFFF] text-[#303235] overflow-hidden">
      {/* Top Header */}
      <ChatHeader
        isFastMode={fastMode}
        onToggleFastMode={() => setFastMode((prev) => !prev)}
        onRestart={startFlow}
        onOpenNotice={() => setIsNoticeOpen(true)}
      />

      {/* Main Chat Conversation Viewport */}
      <main
        ref={chatContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 relative scroll-smooth bg-gradient-to-b from-white via-slate-50/30 to-white"
      >
        <div className="max-w-2xl mx-auto flex flex-col justify-start min-h-full pb-4">
          {/* Welcome Intro Stamp */}
          <div className="text-center my-4 space-y-1">
            <span className="text-[11px] font-medium text-slate-400 bg-slate-100/80 px-3 py-1 rounded-full border border-slate-200/50">
              Hoje • Início do Atendimento Online
            </span>
          </div>

          {/* Messages Stream */}
          <div className="flex flex-col space-y-1">
            {messages.map((msg, index) => {
              // Group avatars: only show avatar on the last message of consecutive host messages
              const nextMsg = messages[index + 1];
              const showAvatar =
                msg.role === 'host' &&
                (!nextMsg || nextMsg.role !== 'host');

              return (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  showAvatar={showAvatar}
                />
              );
            })}

            {/* Typing Indicator */}
            {isTyping && <TypingIndicator />}

            {/* Redirect Final Banner */}
            {redirectState && (
              <RedirectBanner
                redirectState={redirectState}
                onRestart={startFlow}
              />
            )}

            {/* Anchor for Auto-Scroll */}
            <div ref={messagesEndRef} className="h-2" />
          </div>
        </div>

        {/* Floating Scroll-to-Bottom Button */}
        {showScrollBottom && (
          <button
            type="button"
            onClick={() => scrollToBottom('smooth')}
            className="fixed bottom-24 right-6 sm:right-10 z-30 p-2.5 rounded-full bg-white text-slate-700 shadow-md border border-slate-200 hover:bg-slate-50 transition-all active:scale-95 cursor-pointer"
            title="Rolar para a última mensagem"
          >
            <ChevronDown className="w-5 h-5 text-slate-600" />
          </button>
        )}
      </main>

      {/* Interactive Bottom Control Zone */}
      <footer className="shrink-0 z-30">
        {activeInput && (
          <ChatInput
            activeInput={activeInput}
            onSubmit={handleTextInputSubmit}
          />
        )}

        {activeChoices && (
          <ChoiceButtons
            activeChoices={activeChoices}
            onSelect={handleChoiceSelect}
          />
        )}

        {!activeInput && !activeChoices && !redirectState && (
          <div className="bg-white border-t border-slate-200/70 py-3 px-4 text-center">
            <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
              {isTyping ? (
                <>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400 animate-ping" />
                  <span>Aguarde o assistente enviar a próxima mensagem...</span>
                </>
              ) : (
                <span>Atendimento em andamento...</span>
              )}
            </p>
          </div>
        )}

        {redirectState && (
          <div className="bg-white border-t border-slate-200 py-3 px-4 text-center">
            <button
              type="button"
              onClick={startFlow}
              className="inline-flex items-center gap-1.5 text-xs text-[#d31279] hover:underline font-medium cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Deseja recomeçar o fluxo de atendimento?</span>
            </button>
          </div>
        )}
      </footer>

      {/* Security & Integrity Modal */}
      <SecurityNoticeModal
        isOpen={isNoticeOpen}
        onClose={() => setIsNoticeOpen(false)}
      />
    </div>
  );
}
