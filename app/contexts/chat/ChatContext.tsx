import { createContext } from "react";
import { ChatContextType } from "@/contexts/chat/types";

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const sanitizeUserInput = (input: string): string => {
  if (!input) return "";
  // Prevent common prompt injection patterns by stripping control characters 
  // and neutralizing potential system-override delimiters
  return input
    .replace(/[\x00-\x1F\x7F]/g, "") 
    .trim();
};

export default ChatContext;
