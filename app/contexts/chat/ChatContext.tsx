import { createContext } from "react";
import { ChatContextType } from "@/contexts/chat/types";

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const llmCache = new Map<string, any>();

export const getCachedLlmResponse = (prompt: string) => llmCache.get(prompt);
export const setCachedLlmResponse = (prompt: string, response: any) => llmCache.set(prompt, response);

export default ChatContext;
