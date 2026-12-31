export {};

declare global {
  type LuzaEnvironment = "preview" | "production";

  interface Window {
    luzaPreviewMode?: boolean;
    luzaEnvironment?: LuzaEnvironment;
    luzaSupabase?: unknown | null;
    luzaSupabaseError?: string;
  }
}
