import { useState, useEffect, useRef, useCallback } from 'react';

// Browser SpeechRecognition typing
interface SpeechRecognitionEventLike extends Event {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      length: number;
      [index: number]: {
        transcript: string;
        confidence: number;
      };
    };
  };
}

interface SpeechRecognitionErrorEventLike extends Event {
  error: string;
  message?: string;
}

interface SpeechRecognitionLike extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: ((this: SpeechRecognitionLike, ev: Event) => void) | null;
  onresult: ((this: SpeechRecognitionLike, ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((this: SpeechRecognitionLike, ev: SpeechRecognitionErrorEventLike) => void) | null;
  onend: ((this: SpeechRecognitionLike, ev: Event) => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export interface VoiceRecognitionOptions {
  lang?: string;
  continuous?: boolean;
  onFinalTranscript?: (transcript: string) => void;
  onInterimTranscript?: (interim: string) => void;
  onError?: (errorMessage: string) => void;
}

export function useVoiceRecognition(options?: VoiceRecognitionOptions) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(true);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    const SpeechRecognition =
      typeof window !== 'undefined'
        ? window.SpeechRecognition || window.webkitSpeechRecognition
        : undefined;

    if (!SpeechRecognition) {
      setIsSupported(false);
    }
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore already stopped
      }
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(
    (customLang?: string) => {
      setError(null);
      setInterimTranscript('');

      const SpeechRecognition =
        typeof window !== 'undefined'
          ? window.SpeechRecognition || window.webkitSpeechRecognition
          : undefined;

      if (!SpeechRecognition) {
        setIsSupported(false);
        const msg =
          'Speech recognition is not natively supported in this browser. You can type or click voice prompt shortcuts.';
        setError(msg);
        optionsRef.current?.onError?.(msg);
        return;
      }

      // Stop any existing instance
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }

      try {
        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;

        recognition.continuous = optionsRef.current?.continuous ?? false;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        // Choose language: Hindi, Tamil, Bengali, or Indian English
        recognition.lang = customLang || optionsRef.current?.lang || 'en-IN';

        recognition.onstart = () => {
          setIsListening(true);
          setError(null);
        };

        recognition.onresult = (event: SpeechRecognitionEventLike) => {
          let currentInterim = '';
          let currentFinal = '';

          for (let i = event.resultIndex; i < event.results.length; ++i) {
            const resultItem = event.results[i];
            const text = resultItem[0].transcript;
            if (resultItem.isFinal) {
              currentFinal += text;
            } else {
              currentInterim += text;
            }
          }

          if (currentInterim) {
            setInterimTranscript(currentInterim);
            optionsRef.current?.onInterimTranscript?.(currentInterim);
          }

          if (currentFinal) {
            const cleanFinal = currentFinal.trim();
            setTranscript(cleanFinal);
            setInterimTranscript('');
            optionsRef.current?.onFinalTranscript?.(cleanFinal);
          }
        };

        recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
          let userMessage = 'Unable to recognize speech. Please try again.';
          if (event.error === 'not-allowed') {
            userMessage = 'Microphone permission was denied. Please allow microphone access.';
          } else if (event.error === 'no-speech') {
            userMessage = 'No speech was detected. Please try speaking clearly into the microphone.';
          } else if (event.error === 'audio-capture') {
            userMessage = 'No working microphone found. Please check your audio input device.';
          } else if (event.error === 'network') {
            userMessage = 'Speech recognition network connection failed. Please check internet connection.';
          } else if (event.error === 'aborted') {
            userMessage = '';
          }

          if (userMessage) {
            setError(userMessage);
            optionsRef.current?.onError?.(userMessage);
          }
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
          setInterimTranscript('');
        };

        recognition.start();
      } catch (err: unknown) {
        const errorMsg =
          err instanceof Error
            ? err.message
            : 'Could not initialize speech recognition.';
        setError(errorMsg);
        setIsListening(false);
        optionsRef.current?.onError?.(errorMsg);
      }
    },
    []
  );

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
    setError(null);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return {
    isListening,
    transcript,
    interimTranscript,
    error,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  };
}
