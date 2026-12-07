export type ActionState = {
  error?: string;
  success?: string;
} | null;

export type ContentState = {
  error?: string;
  warning?: string;
  body?: string;
  saved?: boolean;
  platform?: string;
  format?: string;
  topic?: string;
} | null;

export type MutationResult = {
  error?: string;
  success?: string;
};
