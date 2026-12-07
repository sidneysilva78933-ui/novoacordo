import { useState, useEffect, useRef, useCallback } from 'react';
import { TypebotExport, ChatMessageItem, Block, Group } from '../types/typebot';
import { SERASA_TYPEBOT_FLOW } from '../data/flowData';

export interface ActiveInputState {
  blockId: string;
  type: 'text' | 'cpf' | 'name';
  placeholder: string;
  buttonLabel: string;
  variableId?: string;
  outgoingEdgeId?: string;
}

export interface ActiveChoiceItem {
  id: string;
  content: string;
  outgoingEdgeId?: string;
  redirectUrl?: string;
}

export interface ActiveChoiceState {
  blockId: string;
  items: ActiveChoiceItem[];
}

export interface RedirectState {
  url: string;
  isNewTab: boolean;
}

export interface FlowEngineOptions {
  flowData?: TypebotExport;
  fastMode?: boolean;
}

export function useFlowEngine(options: FlowEngineOptions = {}) {
  const flow = options.flowData || SERASA_TYPEBOT_FLOW;
  const fastMode = options.fastMode || false;

  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [activeInput, setActiveInput] = useState<ActiveInputState | null>(null);
  const [activeChoices, setActiveChoices] = useState<ActiveChoiceState | null>(null);
  const [redirectState, setRedirectState] = useState<RedirectState | null>(null);
  const [sessionVariables, setSessionVariables] = useState<Record<string, string>>({});
  const [flowCompleted, setFlowCompleted] = useState<boolean>(false);

  // Fast forward multiplier: 1x for original json, 0.25x for fast mode
  const speedMultiplier = fastMode ? 0.3 : 1;

  // Refs to manage timeouts and cancel on reset
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isExecutingRef = useRef<boolean>(false);
  const sessionVariablesRef = useRef<Record<string, string>>({});

  useEffect(() => {
    sessionVariablesRef.current = sessionVariables;
  }, [sessionVariables]);

  const clearCurrentTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Helper maps for quick node lookup
  const groupMap = useRef<Map<string, Group>>(new Map());
  const blockToGroupMap = useRef<Map<string, string>>(new Map());
  const edgeFromMap = useRef<Map<string, string>>(new Map()); // key: blockId or eventId or "blockId:itemId" -> to group/block info

  useEffect(() => {
    const gMap = new Map<string, Group>();
    const bMap = new Map<string, string>();

    flow.groups.forEach((g) => {
      gMap.set(g.id, g);
      g.blocks.forEach((b) => {
        bMap.set(b.id, g.id);
      });
    });

    groupMap.current = gMap;
    blockToGroupMap.current = bMap;
  }, [flow]);

  // Interpolate variables in text
  const interpolateText = useCallback((text: string): string => {
    let result = text;
    const currentVars = sessionVariablesRef.current;
    
    // Replace {{CPF}}
    const cpfVal = currentVars['vcg7gkf1wp321a9r2sigo1aht'] || currentVars['CPF'] || '';
    result = result.replace(/\{\{CPF\}\}/g, cpfVal || '000.000.000-00');

    // Replace {{Nome}} if present
    const nomeVal = currentVars['Nome'] || currentVars['nome'] || '';
    if (nomeVal) {
      result = result.replace(/\{\{Nome\}\}/gi, nomeVal);
    }

    return result;
  }, []);

  // Find target destination from an edgeId or target object
  const findDestinationFromEdge = useCallback((edgeId?: string): { groupId?: string; blockId?: string } | null => {
    if (!edgeId) return null;
    const edge = flow.edges.find((e) => e.id === edgeId);
    if (!edge) return null;
    return {
      groupId: edge.to.groupId,
      blockId: edge.to.blockId
    };
  }, [flow.edges]);

  // Execute a specific block
  const executeBlock = useCallback((groupId: string, blockIndex: number, specificBlockId?: string) => {
    const group = groupMap.current.get(groupId);
    if (!group || !group.blocks || group.blocks.length === 0) {
      setIsTyping(false);
      return;
    }

    let targetIndex = blockIndex;
    if (specificBlockId) {
      const idx = group.blocks.findIndex((b) => b.id === specificBlockId);
      if (idx !== -1) {
        targetIndex = idx;
      }
    }

    if (targetIndex >= group.blocks.length) {
      // Reached end of blocks in this group without explicit edge
      setIsTyping(false);
      return;
    }

    const block: Block = group.blocks[targetIndex];

    const getNextDestination = (): { groupId: string; blockIndex: number; specificBlockId?: string } | null => {
      // 1. Check if block has outgoingEdgeId
      if (block.outgoingEdgeId) {
        const dest = findDestinationFromEdge(block.outgoingEdgeId);
        if (dest && dest.groupId) {
          return { groupId: dest.groupId, blockIndex: 0, specificBlockId: dest.blockId };
        }
      }
      // 2. Otherwise next block in same group
      if (targetIndex + 1 < group.blocks.length) {
        return { groupId, blockIndex: targetIndex + 1 };
      }
      return null;
    };

    switch (block.type) {
      case 'text': {
        setIsTyping(true);
        // Realistic typing emulation
        const textDuration = Math.max(700, Math.min(2000, 900 * speedMultiplier));
        
        timerRef.current = setTimeout(() => {
          setIsTyping(false);
          const richText = block.content?.richText || [];
          // Interpolate variable {{CPF}} inside richText children
          const processedRichText = richText.map((p: any) => ({
            ...p,
            children: (p.children || []).map((c: any) => ({
              ...c,
              text: interpolateText(c.text || '')
            }))
          }));

          setMessages((prev) => [
            ...prev,
            {
              id: `${block.id}-${Date.now()}`,
              role: 'host',
              type: 'text',
              richText: processedRichText,
              timestamp: new Date()
            }
          ]);

          // Special funnel step: after the debt text, show the interactive CPF Negativado card
          if (block.id === 'ediw3kt5xuv1o7tqj3rqbdx4') {
            setIsTyping(true);
            const cardDelay = 3000 * speedMultiplier;

            timerRef.current = setTimeout(() => {
              setIsTyping(false);
              const currentVars = sessionVariablesRef.current;
              const userCpf = currentVars['vcg7gkf1wp321a9r2sigo1aht'] || currentVars['CPF'] || '';
              const userNome = currentVars['Nome'] || '';

              setMessages((prev) => [
                ...prev,
                {
                  id: `cpf-status-${Date.now()}`,
                  role: 'host',
                  type: 'cpf_status',
                  cpf: userCpf,
                  nome: userNome,
                  timestamp: new Date()
                }
              ]);

              const next = getNextDestination();
              if (next) {
                timerRef.current = setTimeout(() => {
                  executeBlock(next.groupId, next.blockIndex, next.specificBlockId);
                }, 3000 * speedMultiplier);
              }
            }, cardDelay);

            return;
          }

          // Special funnel step: after "Boas notícias, SOMENTE HOJE..." text, show the 99% discount image
          if (block.id === 'yr995ukgt1n0nl6xh6ht1wh1') {
            setIsTyping(true);
            const imgDelay = 3000 * speedMultiplier;

            timerRef.current = setTimeout(() => {
              setIsTyping(false);
              setMessages((prev) => [
                ...prev,
                {
                  id: `desconto-img-${Date.now()}`,
                  role: 'host',
                  type: 'image',
                  imageUrl: 'https://i.postimg.cc/MpQWKNmL/Oferta-Serasa-99-de-Desconto.png',
                  localFallbackUrl: '/assets/images/oferta_desconto_99.png',
                  imageAlt: 'Oferta Serasa 99% de Desconto',
                  timestamp: new Date()
                }
              ]);

              const next = getNextDestination();
              if (next) {
                timerRef.current = setTimeout(() => {
                  executeBlock(next.groupId, next.blockIndex, next.specificBlockId);
                }, 3000 * speedMultiplier);
              }
            }, imgDelay);

            return;
          }

          // Special funnel step: after the offer question text, show the animated FeiraoOfferCard
          if (block.id === 'b3cl8q3e5k3x0ie0lo9z65nz') {
            setIsTyping(true);
            const cardDelay = 3000 * speedMultiplier;

            timerRef.current = setTimeout(() => {
              setIsTyping(false);
              setMessages((prev) => [
                ...prev,
                {
                  id: `feirao-offer-${Date.now()}`,
                  role: 'host',
                  type: 'feirao_offer',
                  onAction: () => {
                    handleChoiceSelect({
                      id: 'bpb70iwc7ofta1im2fgae4sm',
                      content: 'Sim, quero quitar minha dívida',
                      outgoingEdgeId: 'qk2jw58y5t4s690i4ob6rid6'
                    });
                  },
                  timestamp: new Date()
                }
              ]);

              const next = getNextDestination();
              if (next) {
                timerRef.current = setTimeout(() => {
                  executeBlock(next.groupId, next.blockIndex, next.specificBlockId);
                }, 3000 * speedMultiplier);
              }
            }, cardDelay);

            return;
          }

          const next = getNextDestination();
          if (next) {
            // Unified 3-second delay for all messages, cards, and buttons across the full funnel
            const transitionDelay = 3000;

            timerRef.current = setTimeout(() => {
              executeBlock(next.groupId, next.blockIndex, next.specificBlockId);
            }, transitionDelay * speedMultiplier);
          }
        }, textDuration);
        break;
      }

      case 'image': {
        setIsTyping(true);
        const imageDelay = 2000 * speedMultiplier;
        timerRef.current = setTimeout(() => {
          setIsTyping(false);

          // Check if this is the system analysis step
          if (block.id === 'k2mzpbkvu9z4y7gluqvee2hk') {
            const currentVars = sessionVariablesRef.current;
            const userCpf = currentVars['vcg7gkf1wp321a9r2sigo1aht'] || currentVars['CPF'] || '';
            const userNome = currentVars['Nome'] || '';

            setMessages((prev) => [
              ...prev,
              {
                id: `${block.id}-${Date.now()}`,
                role: 'host',
                type: 'analysis',
                cpf: userCpf,
                nome: userNome,
                timestamp: new Date()
              }
            ]);

            // Allow the user to see the loading progress and the green confirmed checkmark
            const animDuration = 3000 * speedMultiplier;
            const next = getNextDestination();
            if (next) {
              timerRef.current = setTimeout(() => {
                executeBlock(next.groupId, next.blockIndex, next.specificBlockId);
              }, animDuration);
            }
            return;
          }

          const url = block.content?.url || '';
          const fallback = block.content?.localFallbackUrl || '';
          const alt = block.content?.alt || 'Imagem do atendimento';

          setMessages((prev) => [
            ...prev,
            {
              id: `${block.id}-${Date.now()}`,
              role: 'host',
              type: 'image',
              imageUrl: url,
              localFallbackUrl: fallback,
              imageAlt: alt,
              timestamp: new Date()
            }
          ]);

          const next = getNextDestination();
          if (next) {
            timerRef.current = setTimeout(() => {
              executeBlock(next.groupId, next.blockIndex, next.specificBlockId);
            }, 3000 * speedMultiplier);
          }
        }, imageDelay);
        break;
      }

      case 'Wait': {
        setIsTyping(true);
        // Unified 3-second wait delay across the funnel
        const waitMs = 3000 * speedMultiplier;

        timerRef.current = setTimeout(() => {
          setIsTyping(false);
          const next = getNextDestination();
          if (next) {
            executeBlock(next.groupId, next.blockIndex, next.specificBlockId);
          }
        }, waitMs);
        break;
      }

      case 'text input': {
        setIsTyping(false);
        const placeholder = block.options?.labels?.placeholder || 'Digite sua resposta...';
        const buttonLabel = block.options?.labels?.button || 'Enviar';
        const variableId = block.options?.variableId;

        // Detect if it's CPF or Name based on variable or placeholder
        let inputKind: 'cpf' | 'name' | 'text' = 'text';
        if (variableId === 'vcg7gkf1wp321a9r2sigo1aht' || placeholder.toLowerCase().includes('cpf')) {
          inputKind = 'cpf';
        } else if (placeholder.toLowerCase().includes('nome')) {
          inputKind = 'name';
        }

        setActiveInput({
          blockId: block.id,
          type: inputKind,
          placeholder,
          buttonLabel,
          variableId,
          outgoingEdgeId: block.outgoingEdgeId
        });
        break;
      }

      case 'choice input': {
        setIsTyping(false);
        const items = block.items || [];
        setActiveChoices({
          blockId: block.id,
          items: items.map((it) => {
            let redirectUrl: string | undefined = undefined;
            if (it.outgoingEdgeId) {
              const dest = findDestinationFromEdge(it.outgoingEdgeId);
              if (dest && dest.groupId) {
                const targetGroup = groupMap.current.get(dest.groupId);
                const redirectBlock = targetGroup?.blocks?.find((b) => b.type === 'Redirect');
                if (redirectBlock && redirectBlock.options?.url) {
                  redirectUrl = redirectBlock.options.url;
                }
              }
            }
            return {
              id: it.id,
              content: it.content,
              outgoingEdgeId: it.outgoingEdgeId,
              redirectUrl
            };
          })
        });
        break;
      }

      case 'Redirect': {
        setIsTyping(false);
        const url = block.options?.url || '';
        const isNewTab = Boolean(block.options?.isNewTab);
        setRedirectState({ url, isNewTab });
        setFlowCompleted(true);
        break;
      }

      default: {
        setIsTyping(false);
        const next = getNextDestination();
        if (next) {
          executeBlock(next.groupId, next.blockIndex, next.specificBlockId);
        }
        break;
      }
    }
  }, [flow, speedMultiplier, interpolateText, findDestinationFromEdge]);

  // Start the flow from start event
  const startFlow = useCallback(() => {
    clearCurrentTimer();
    setMessages([]);
    setIsTyping(false);
    setActiveInput(null);
    setActiveChoices(null);
    setRedirectState(null);
    setSessionVariables({});
    setFlowCompleted(false);
    sessionVariablesRef.current = {};

    const startEvent = flow.events.find((e) => e.type === 'start') || flow.events[0];
    if (!startEvent || !startEvent.outgoingEdgeId) return;

    const dest = findDestinationFromEdge(startEvent.outgoingEdgeId);
    if (dest && dest.groupId) {
      const targetGroupId = dest.groupId;
      // Slight delay before start for smooth entry
      timerRef.current = setTimeout(() => {
        executeBlock(targetGroupId, 0, dest.blockId);
      }, 500 * speedMultiplier);
    }
  }, [clearCurrentTimer, flow, findDestinationFromEdge, executeBlock, speedMultiplier]);

  // Handle user submitting text input
  const handleTextInputSubmit = useCallback((value: string) => {
    if (!activeInput) return;
    const inputConfig = activeInput;

    // Add user response to chat
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        role: 'user',
        type: 'text',
        plainText: value,
        timestamp: new Date()
      }
    ]);

    // Save variable if configured
    if (inputConfig.variableId) {
      setSessionVariables((prev) => {
        const next = {
          ...prev,
          [inputConfig.variableId!]: value,
          ...(inputConfig.type === 'cpf' ? { CPF: value } : {}),
          ...(inputConfig.type === 'name' ? { Nome: value } : {})
        };
        sessionVariablesRef.current = next;
        return next;
      });
    } else if (inputConfig.type === 'name') {
      setSessionVariables((prev) => {
        const next = { ...prev, Nome: value };
        sessionVariablesRef.current = next;
        return next;
      });
    }

    setActiveInput(null);

    // Follow outgoing edge
    if (inputConfig.outgoingEdgeId) {
      const dest = findDestinationFromEdge(inputConfig.outgoingEdgeId);
      if (dest && dest.groupId) {
        const targetGroupId = dest.groupId;
        timerRef.current = setTimeout(() => {
          executeBlock(targetGroupId, 0, dest.blockId);
        }, 300 * speedMultiplier);
      }
    }
  }, [activeInput, findDestinationFromEdge, executeBlock, speedMultiplier]);

  // Handle user clicking choice button
  const handleChoiceSelect = useCallback((item: { id: string; content: string; outgoingEdgeId?: string }) => {
    if (!activeChoices) return;

    // Add user response to chat
    setMessages((prev) => [
      ...prev,
      {
        id: `user-choice-${Date.now()}`,
        role: 'user',
        type: 'text',
        plainText: item.content,
        timestamp: new Date()
      }
    ]);

    setActiveChoices(null);

    if (item.outgoingEdgeId) {
      const dest = findDestinationFromEdge(item.outgoingEdgeId);
      if (dest && dest.groupId) {
        const targetGroupId = dest.groupId;
        timerRef.current = setTimeout(() => {
          executeBlock(targetGroupId, 0, dest.blockId);
        }, 350 * speedMultiplier);
      }
    }
  }, [activeChoices, findDestinationFromEdge, executeBlock, speedMultiplier]);

  // Start on mount
  useEffect(() => {
    startFlow();
    return () => {
      clearCurrentTimer();
    };
  }, []);

  return {
    messages,
    isTyping,
    activeInput,
    activeChoices,
    redirectState,
    sessionVariables,
    flowCompleted,
    startFlow,
    handleTextInputSubmit,
    handleChoiceSelect
  };
}
