/**
 * Exact TypeScript contracts matching the FastAPI backend schemas
 * (backend/app/schemas/request.py & backend/app/schemas/response.py).
 */

export type SupportedLanguageCode = "en" | "hi" | "mr";

export type AppRoute =
  | "home"
  | "assistant"
  | "schemes"
  | "how-it-works"
  | "about";

export interface LanguageOption {
  code: SupportedLanguageCode;
  name: string;
  nativeName: string;
  bcp47: string;
  shortLabel: string;
}

/** GET /api/v1/config */
export interface BackendLanguageInfo {
  code: string;
  name: string;
  native_name: string;
}

export interface FeaturesConfig {
  feedback_enabled: boolean;
  voice_input_enabled: boolean;
  ai_pipeline_connected: boolean;
}

export interface ConfigResponse {
  app_name: string;
  version: string;
  default_language: string;
  supported_languages: BackendLanguageInfo[];
  max_query_length: number;
  features: FeaturesConfig;
}

/** GET /health */
export interface HealthResponse {
  status: string;
  service: string;
  version: string;
  timestamp: string;
  ai_integration_status: "placeholder" | "configured" | string;
}

/** POST /api/v1/query */
export interface QueryRequest {
  query: string;
  language: string;
  session_id?: string | null;
  metadata?: Record<string, unknown> | null;
}

export interface SourceReference {
  title?: string | null;
  url?: string | null;
  snippet?: string | null;
  score?: number | null;
  [key: string]: unknown;
}

export interface ErrorDetail {
  code: string;
  message: string;
  details?: unknown;
}

export interface ErrorResponse {
  success: false;
  error: ErrorDetail;
  request_id?: string | null;
}

export interface QueryResponse {
  success: boolean;
  answer: string | null;
  language: string;
  sources: SourceReference[];
  is_mock: boolean;
  error: ErrorDetail | string | null;
}

/** POST /api/v1/feedback */
export type FeedbackCategory =
  | "accuracy"
  | "language_quality"
  | "relevance"
  | "completeness"
  | "other";

export interface FeedbackRequest {
  query: string;
  language: string;
  rating: number;
  helpful?: boolean | null;
  answer?: string | null;
  query_id?: string | null;
  category?: FeedbackCategory | null;
  comment?: string | null;
}

export interface FeedbackResponse {
  success: boolean;
  feedback_id: string;
  persisted: boolean;
  message: string;
  received_at: string;
  error: ErrorDetail | string | null;
}

/** Structured representation extracted from backend QueryResponse */
export interface StructuredSchemeAnswer {
  schemeName?: string;
  overview?: string;
  eligibility?: string[];
  benefits?: string[];
  requiredDocuments?: string[];
  applicationProcess?: string[];
  whereToApply?: string;
  lastUpdated?: string;
  rawTextFallback?: string;
}

export type ResponseOrigin = "live-ai" | "backend-placeholder" | "offline-demo";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  language: SupportedLanguageCode;
  text: string;
  timestamp: string;
  requestId?: string | null;
  /** Present on assistant messages */
  queryText?: string;
  response?: QueryResponse;
  origin?: ResponseOrigin;
  error?: {
    code: string;
    message: string;
    canRetry: boolean;
  };
  feedbackState?: {
    submitted: boolean;
    helpful: boolean | null;
    submitting: boolean;
    feedbackId?: string;
    errorMessage?: string;
  };
}
