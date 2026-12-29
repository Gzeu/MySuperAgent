import { createContext } from "react";
import { ChatContextType } from "@/contexts/chat/types";

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const sanitizeUserInput = (input: string): string => {
  if (!input) return "";
  return input
    .replace(/[\x00-\x1F\x7F]/g, " ")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, 4000);
};

export default ChatContext;
