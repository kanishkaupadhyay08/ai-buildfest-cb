import { SupportedLanguageCode } from "../types/api";

export type SpeechErrorCode =
  | "unsupported"
  | "permission-denied"
  | "no-speech"
  | "audio-capture"
  | "network"
  | "aborted"
  | "unknown";

export interface SpeechStartOptions {
  language: SupportedLanguageCode;
  onInterimResult?: (transcript: string) => void;
  onFinalResult: (transcript: string) => void;
  onError: (code: SpeechErrorCode) => void;
  onEnd: () => void;
}

export interface SpeechRecognizerAdapter {
  isSupported(): boolean;
  start(options: SpeechStartOptions): void;
  stop(): void;
}

const BCP47_MAP: Record<SupportedLanguageCode, string> = {
  en: "en-IN",
  hi: "hi-IN",
  mr: "mr-IN",
};

interface BrowserSpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface BrowserSpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  [index: number]: BrowserSpeechRecognitionAlternative;
}

interface BrowserSpeechRecognitionEvent {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: BrowserSpeechRecognitionResult;
  };
}

interface BrowserSpeechRecognitionErrorEvent {
  error: string;
  message?: string;
}

interface BrowserSpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((event: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognitionInstance;

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function mapBrowserSpeechError(errorName: string): SpeechErrorCode {
  switch (errorName) {
    case "not-allowed":
    case "service-not-allowed":
      return "permission-denied";
    case "no-speech":
      return "no-speech";
    case "audio-capture":
      return "audio-capture";
    case "network":
      return "network";
    case "aborted":
      return "aborted";
    default:
      return "unknown";
  }
}

/**
 * Browser Web Speech API adapter.
 * Kept behind `SpeechRecognizerAdapter` so a dedicated backend speech API
 * (e.g., Bhashini / Whisper) can be plugged in later with zero UI rewrites.
 */
export class WebSpeechRecognitionAdapter implements SpeechRecognizerAdapter {
  private recognition: BrowserSpeechRecognitionInstance | null = null;
  private isListening = false;

  public isSupported(): boolean {
    return getSpeechRecognitionConstructor() !== null;
  }

  public start(options: SpeechStartOptions): void {
    const Constructor = getSpeechRecognitionConstructor();
    if (!Constructor) {
      options.onError("unsupported");
      options.onEnd();
      return;
    }

    this.stop();

    const instance = new Constructor();
    instance.lang = BCP47_MAP[options.language];
    instance.continuous = false;
    instance.interimResults = true;
    instance.maxAlternatives = 1;

    let emittedFinal = false;

    instance.onresult = (event) => {
      let interimTranscript = "";
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const text = result[0]?.transcript ?? "";
        if (result.isFinal) {
          finalTranscript += text;
        } else {
          interimTranscript += text;
        }
      }

      if (interimTranscript.trim() && options.onInterimResult) {
        options.onInterimResult(interimTranscript.trim());
      }
      if (finalTranscript.trim()) {
        emittedFinal = true;
        options.onFinalResult(finalTranscript.trim());
      }
    };

    instance.onerror = (event) => {
      if (event.error === "aborted" && emittedFinal) {
        return;
      }
      options.onError(mapBrowserSpeechError(event.error));
    };

    instance.onend = () => {
      this.isListening = false;
      this.recognition = null;
      options.onEnd();
    };

    try {
      this.recognition = instance;
      this.isListening = true;
      instance.start();
    } catch {
      this.isListening = false;
      this.recognition = null;
      options.onError("unknown");
      options.onEnd();
    }
  }

  public stop(): void {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch {
        // Ignore stop errors if already stopped
      }
    }
    this.isListening = false;
    this.recognition = null;
  }
}

export const speechRecognizer: SpeechRecognizerAdapter =
  new WebSpeechRecognitionAdapter();
