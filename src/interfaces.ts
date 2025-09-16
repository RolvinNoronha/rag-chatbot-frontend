export interface Response {
  success: boolean;
  data: Data;
  error: Error;
}

export interface Data {
  messages: Message[];
}

export interface Message {
  role: string;
  content: ContentContent | string;
}

export interface ContentContent {
  candidates: Candidate[];
  usageMetadata: UsageMetadata;
  modelVersion: string;
  responseId: string;
}

export interface Candidate {
  content: CandidateContent;
  finishReason: string;
  index: number;
}

export interface CandidateContent {
  parts: Part[];
  role: string;
}

export interface Part {
  text: string;
}

export interface UsageMetadata {
  promptTokenCount: number;
  candidatesTokenCount: number;
  totalTokenCount: number;
  promptTokensDetails: PromptTokensDetail[];
  thoughtsTokenCount: number;
}

export interface PromptTokensDetail {
  modality: string;
  tokenCount: number;
}

export interface Session {
  sessionId: string;
  text: string;
}
