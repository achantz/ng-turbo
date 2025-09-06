export type Role = "user" | "system" | "assistant";
export type Message = {
  content: string;
  role: Role;
};
export type Choice = {
  finish_reason: string;
  index: number;
  message: Message;
};
export type LLMRequest = {
  model: string;
  messages: Message[];
};
export type LLMResponse = {
  choices: Choice[];
};
export type LLMMessage = Message & { id: string };
