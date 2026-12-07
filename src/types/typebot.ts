export type BlockType =
  | 'text'
  | 'image'
  | 'text input'
  | 'choice input'
  | 'Wait'
  | 'Redirect';

export interface RichTextChild {
  text: string;
  bold?: boolean;
}

export interface RichTextParagraph {
  type?: string;
  children: RichTextChild[];
}

export interface TextBlockContent {
  richText: RichTextParagraph[];
}

export interface ImageBlockContent {
  url: string;
}

export interface WaitBlockOptions {
  secondsToWaitFor: string | number;
}

export interface TextInputBlockOptions {
  labels?: {
    placeholder?: string;
    button?: string;
  };
  variableId?: string;
  isLong?: boolean;
}

export interface ChoiceItem {
  id: string;
  content: string;
  outgoingEdgeId?: string;
}

export interface ChoiceBlockOptions {
  isMultipleChoice?: boolean;
  buttonLabel?: string;
  isSearchable?: boolean;
  searchInputPlaceholder?: string;
}

export interface RedirectBlockOptions {
  url: string;
  isNewTab?: boolean;
}

export interface Block {
  id: string;
  type: BlockType;
  outgoingEdgeId?: string;
  content?: TextBlockContent | ImageBlockContent | any;
  options?: WaitBlockOptions | TextInputBlockOptions | ChoiceBlockOptions | RedirectBlockOptions | any;
  items?: ChoiceItem[];
}

export interface Group {
  id: string;
  title: string;
  graphCoordinates?: { x: number; y: number };
  blocks: Block[];
}

export interface EdgeEndpoint {
  eventId?: string;
  groupId?: string;
  blockId?: string;
  itemId?: string;
}

export interface Edge {
  id: string;
  from: EdgeEndpoint;
  to: EdgeEndpoint;
}

export interface TypebotVariable {
  id: string;
  name: string;
  isSessionVariable?: boolean;
}

export interface TypebotTheme {
  general?: {
    font?: string;
    background?: {
      type: string;
      content: string;
    };
  };
  chat?: {
    hostAvatar?: {
      isEnabled: boolean;
      url: string;
    };
    hostBubbles?: {
      backgroundColor: string;
      color: string;
    };
    guestBubbles?: {
      backgroundColor: string;
      color: string;
    };
    buttons?: {
      backgroundColor: string;
      color: string;
    };
    inputs?: {
      backgroundColor: string;
      color: string;
      placeholderColor: string;
    };
  };
}

export interface TypebotExport {
  version: string;
  id: string;
  name: string;
  events: Array<{
    id: string;
    outgoingEdgeId?: string;
    type: string;
  }>;
  groups: Group[];
  edges: Edge[];
  variables: TypebotVariable[];
  theme?: TypebotTheme;
  settings?: {
    typingEmulation?: {
      enabled: boolean;
      speed: number;
      maxDelay: number;
    };
  };
}

export interface ChatMessageItem {
  id: string;
  role: 'host' | 'user';
  type: 'text' | 'image' | 'info' | 'analysis' | 'cpf_status' | 'feirao_offer';
  richText?: RichTextParagraph[];
  plainText?: string;
  imageUrl?: string;
  localFallbackUrl?: string;
  imageAlt?: string;
  cpf?: string;
  nome?: string;
  onAction?: () => void;
  timestamp: Date;
}
