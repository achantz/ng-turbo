export type CardData = {
  id: string;
  title: string;
  description?: string;
  type?: "task" | "story" | "bug";
  points?: number;
};
