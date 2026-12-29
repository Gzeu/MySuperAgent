import { createContext } from "react";
import { ChatContextType } from "@/contexts/chat/types";

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const sanitizeUserInput = (input: string): string => {
  return input.trim().replace(/[\r\n]+/g, ' ').slice(0, 4000);
};

export default ChatContext;
