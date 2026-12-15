export type ToolKind = "content" | "seo" | "strategy";
export type SavedItem = {
  id: string;
  kind: ToolKind;
  title: string;
  prompt: string;
  result: string;
  createdAt: string;
};
