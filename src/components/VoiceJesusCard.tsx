import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AudioLines,
  Mic,
  MicOff,
  PhoneOff,
  Send,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getLocalizedVoicePrompts } from '../i18n/contentTranslations';
import { wsUrl } from '../lib/api';
import { ScriptureVerse } from '../types/holdfirm';

interface VoiceJesusCardProps {
  currentStreak: number;
  anchorVerse: ScriptureVerse;
  compact?: boolean;
}

interface TranscriptTurn {
  id: string;
  speaker: 'jesus' | 'you';
  text: string;
}

type SessionPhase = 'idle' | 'connecting' | 'connected';

function float32ToBase64Pcm16(samples: Float32Array): string {
  const buffer = new ArrayBuffer(samples.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < samples.length; i += 1) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(
      i * 2,
      clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff,
      true
    );
  }
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64Pcm24kToAudioBuffer(
  ctx: AudioContext,
  base64: string
): AudioBuffer {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const audioBuffer = ctx.createBuffer(1, sampleCount, 24000);
  const channel = audioBuffer.getChannelData(0);
  for (let i = 0; i < sampleCount; i += 1) {
    channel[i] = view.getInt16(i * 2, true) / 32768;
  }
  return audioBuffer;
}

export function VoiceJesusCard({
  currentStreak,
  anchorVerse,
  compact = false,
}: VoiceJesusCardProps) {
  const { language, meta, t } = useLanguage();
  const voicePrompts = getLocalizedVoicePrompts(language);
  const [phase, setPhase] = useState<SessionPhase>('idle');
  const [muted, setMuted] = useState(false);
  const [micAvailable, setMicAvailable] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);
  const [textInput, setTextInput] = useState('');
  const [transcript, setTranscript] = useState<TranscriptTurn[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const nextStartTimeRef = useRef(0);
  const mutedRef = useRef(false);
  const pendingPromptRef = useRef<string | null>(null);
  const transcriptContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    const el = transcriptContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [transcript]);

  const clearAudioQueue = useCallback(() => {
    for (const source of activeSourcesRef.current) {
      try {
        source.stop();
      } catch {
        // Already stopped
      }
    }
    activeSourcesRef.current = [];
    nextStartTimeRef.current = 0;
    setIsSpeaking(false);
  }, []);

  const stopSession = useCallback(() => {
    clearAudioQueue();

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore disconnect error
      }
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }

    if (inputCtxRef.current) {
      void inputCtxRef.current.close().catch(() => undefined);
      inputCtxRef.current = null;
    }

    if (outputCtxRef.current) {
      void outputCtxRef.current.close().catch(() => undefined);
      outputCtxRef.current = null;
    }

    if (wsRef.current) {
      const ws = wsRef.current;
      wsRef.current = null;
      if (
        ws.readyState === WebSocket.OPEN ||
        ws.readyState === WebSocket.CONNECTING
      ) {
        ws.close();
      }
    }

    pendingPromptRef.current = null;
    setPhase('idle');
    setIsSpeaking(false);
  }, [clearAudioQueue]);

  useEffect(() => {
    return () => {
      stopSession();
    };
  }, [stopSession]);

  const appendTranscript = useCallback(
    (speaker: 'jesus' | 'you', chunk: string) => {
      const cleaned = chunk;
      if (!cleaned) return;
      setTranscript((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.speaker === speaker) {
          return [
            ...prev.slice(0, -1),
            { ...last, text: `${last.text}${cleaned}` },
          ];
        }
        return [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            speaker,
            text: cleaned,
          },
        ];
      });
    },
    []
  );

  const playIncomingPcmChunk = useCallback((base64Audio: string) => {
    const outCtx = outputCtxRef.current;
    if (!outCtx) return;

    if (outCtx.state === 'suspended') {
      void outCtx.resume();
    }

    const audioBuffer = base64Pcm24kToAudioBuffer(outCtx, base64Audio);
    const source = outCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(outCtx.destination);

    const startAt = Math.max(
      outCtx.currentTime + 0.02,
      nextStartTimeRef.current
    );
    source.start(startAt);
    nextStartTimeRef.current = startAt + audioBuffer.duration;
    activeSourcesRef.current.push(source);
    setIsSpeaking(true);

    source.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter(
        (s) => s !== source
      );
      if (activeSourcesRef.current.length === 0) {
        setIsSpeaking(false);
      }
    };
  }, []);

  const sendTextTurn = useCallback((messageText: string) => {
    const trimmed = messageText.trim();
    if (!trimmed) return;
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    ws.send(JSON.stringify({ text: trimmed }));
  }, []);

  const startSession = useCallback(
    async (initialPrompt?: string) => {
      if (phase !== 'idle') return;
      setErrorMsg(null);
      setNoticeMsg(null);
      setTranscript([]);
      setPhase('connecting');

      pendingPromptRef.current =
        initialPrompt || voicePrompts.defaultInitialPrompt;

      try {
        const outputCtx = new AudioContext({ sampleRate: 24000 });
        await outputCtx.resume();
        outputCtxRef.current = outputCtx;
      } catch {
        setErrorMsg(t('voiceAudioInitError'));
        setPhase('idle');
        return;
      }

      // Attempt mic setup gracefully; if denied/unavailable, remain active in listen + text mode
      let stream: MediaStream | null = null;
      try {
        if (navigator.mediaDevices?.getUserMedia) {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          mediaStreamRef.current = stream;
          setMicAvailable(true);
        } else {
          setMicAvailable(false);
        }
      } catch {
        setMicAvailable(false);
        setMuted(true);
        setNoticeMsg(t('voiceMicUnavailable'));
      }

      const params = new URLSearchParams({
        streak: String(currentStreak),
        anchorRef: anchorVerse.ref,
        lang: language,
        langName: meta.englishName,
      });
      const ws = new WebSocket(wsUrl(`/ws/live?${params.toString()}`));
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            status?: string;
            audio?: string;
            inputTranscript?: string;
            outputTranscript?: string;
            interrupted?: boolean;
            error?: string;
          };

          if (msg.error) {
            setErrorMsg(msg.error);
            stopSession();
            return;
          }

          if (msg.status === 'connected') {
            setPhase('connected');

            // Wire microphone capture only after WebSocket is ready
            if (stream && !inputCtxRef.current) {
              try {
                const inputCtx = new AudioContext({ sampleRate: 16000 });
                inputCtxRef.current = inputCtx;
                const source = inputCtx.createMediaStreamSource(stream);
                const processor = inputCtx.createScriptProcessor(4096, 1, 1);
                processorRef.current = processor;

                source.connect(processor);
                processor.connect(inputCtx.destination);

                processor.onaudioprocess = (e) => {
                  if (mutedRef.current) return;
                  const activeWs = wsRef.current;
                  if (!activeWs || activeWs.readyState !== WebSocket.OPEN) {
                    return;
                  }
                  const pcmBase64 = float32ToBase64Pcm16(
                    e.inputBuffer.getChannelData(0)
                  );
                  activeWs.send(JSON.stringify({ audio: pcmBase64 }));
                };
              } catch {
                setMicAvailable(false);
                setMuted(true);
              }
            }

            if (pendingPromptRef.current) {
              const promptToSend = pendingPromptRef.current;
              pendingPromptRef.current = null;
              ws.send(JSON.stringify({ text: promptToSend }));
            }
          }

          if (msg.audio) {
            playIncomingPcmChunk(msg.audio);
          }

          if (msg.inputTranscript) {
            appendTranscript('you', msg.inputTranscript);
          }

          if (msg.outputTranscript) {
            appendTranscript('jesus', msg.outputTranscript);
          }

          if (msg.interrupted) {
            clearAudioQueue();
          }
        } catch {
          // Ignore non-JSON frames
        }
      };

      ws.onerror = () => {
        setErrorMsg(t('voiceConnectError'));
        stopSession();
      };

      ws.onclose = () => {
        if (wsRef.current === ws) {
          stopSession();
        }
      };
    },
    [
      anchorVerse.ref,
      appendTranscript,
      clearAudioQueue,
      currentStreak,
      language,
      meta.englishName,
      phase,
      playIncomingPcmChunk,
      stopSession,
      t,
      voicePrompts.defaultInitialPrompt,
    ]
  );

  const handleSubmitText = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textInput.trim();
    if (!trimmed) return;
    appendTranscript('you', trimmed);
    sendTextTurn(trimmed);
    setTextInput('');
  };

  const handleQuickPrompt = (prompt: string) => {
    if (phase === 'idle') {
      void startSession(prompt);
    } else if (phase === 'connected') {
      appendTranscript('you', prompt);
      sendTextTurn(prompt);
    }
  };

  return (
    <section
      aria-label={t('voiceCardTitle')}
      className={`rounded-2xl border border-[#E07A2F]/30 bg-[var(--hf-surface)] ${
        compact ? 'p-5' : 'p-6 sm:p-7'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`relative flex size-11 shrink-0 items-center justify-center rounded-xl border bg-[var(--hf-surface-elevated)] transition-colors ${
              isSpeaking
                ? 'border-[#E07A2F] text-[#F7B277]'
                : 'border-white/[0.08] text-[#E07A2F]'
            }`}
          >
            {isSpeaking ? (
              <Volume2 className="size-5" />
            ) : (
              <AudioLines className="size-5" />
            )}
          </div>
          <div>
            <p className="text-xs font-medium text-[#E07A2F]">
              {t('voiceSanctuaryLabel')} · {anchorVerse.ref}
            </p>
            <h2 className="font-display mt-0.5 text-xl font-medium text-[#F4F5F7]">
              {t('voiceCardTitle')}
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#9BA3B0]">
              {t('voiceCardDesc')}
            </p>
          </div>
        </div>

        {/* Primary Session Action */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {phase === 'idle' && (
            <button
              type="button"
              onClick={() => void startSession()}
              className="ember-gradient flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-95 active:scale-[0.98]"
            >
              <AudioLines className="size-4" />
              <span>{t('hearJesusNow')}</span>
            </button>
          )}

          {phase === 'connecting' && (
            <button
              type="button"
              onClick={stopSession}
              className="flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-4 py-2 text-xs font-medium text-[#D0D5DD] whitespace-nowrap"
            >
              <span>{t('connectingVoice')}</span>
            </button>
          )}

          {phase === 'connected' && (
            <>
              <button
                type="button"
                disabled={!micAvailable}
                onClick={() => setMuted((prev) => !prev)}
                aria-label={muted ? t('listening') : t('micMuted')}
                className={`flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors disabled:opacity-50 ${
                  muted
                    ? 'border-white/[0.08] bg-[var(--hf-surface-inset)] text-[#9BA3B0]'
                    : 'border-[#E07A2F]/45 bg-[var(--hf-surface-elevated)] text-[#F7B277]'
                }`}
              >
                {muted ? (
                  <>
                    <MicOff className="size-4" />
                    <span>{t('micMuted')}</span>
                  </>
                ) : (
                  <>
                    <Mic className="size-4" />
                    <span>{t('listening')}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={stopSession}
                className="flex min-h-[44px] items-center gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-200 whitespace-nowrap transition-colors hover:bg-red-500/20"
              >
                <PhoneOff className="size-3.5" />
                <span>{t('endSession')}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Quick encouragement starters */}
      <div className="mt-4 flex flex-wrap gap-2">
        {voicePrompts.quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={phase === 'connecting'}
            onClick={() => handleQuickPrompt(prompt)}
            className="min-h-[36px] rounded-xl border border-white/[0.08] bg-[var(--hf-surface-inset)] px-3.5 py-1.5 text-start text-xs text-[#D0D5DD] transition-colors hover:border-[#E07A2F]/45 hover:text-[#F4F5F7] disabled:opacity-50"
          >
            “{prompt}”
          </button>
        ))}
      </div>

      {/* Live Voice Status & Transcript when active or after conversation */}
      {(phase === 'connected' || transcript.length > 0) && (
        <div className="mt-5 space-y-3 border-t border-white/[0.06] pt-4">
          {phase === 'connected' && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-[#E07A2F]">
                {isSpeaking
                  ? t('jesusSpeakingStatus')
                  : muted || !micAvailable
                    ? t('listeningMutedStatus')
                    : t('liveVoiceOpenStatus')}
              </span>
              <span className="font-mono text-[11px] text-[#9BA3B0]">
                {t('voiceQualityNote')}
              </span>
            </div>
          )}

          {transcript.length > 0 && (
            <div
              ref={transcriptContainerRef}
              className="max-h-56 space-y-2.5 overflow-y-auto rounded-xl border border-white/[0.06] bg-[var(--hf-surface-inset)] p-4"
            >
              {transcript.map((turn) => (
                <div key={turn.id} className="space-y-0.5">
                  <p
                    className={`text-[11px] font-semibold ${
                      turn.speaker === 'jesus'
                        ? 'text-[#E07A2F]'
                        : 'text-[#9BA3B0]'
                    }`}
                  >
                    {turn.speaker === 'jesus'
                      ? t('speakerJesus')
                      : t('speakerYou')}
                  </p>
                  <p
                    className={
                      turn.speaker === 'jesus'
                        ? 'font-display text-sm leading-relaxed text-[#F4F5F7] italic'
                        : 'text-xs leading-relaxed text-[#D0D5DD]'
                    }
                  >
                    {turn.text}
                  </p>
                </div>
              ))}
            </div>
          )}

          {phase === 'connected' && (
            <form onSubmit={handleSubmitText} className="flex gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder={t('voiceInputPlaceholder')}
                aria-label={t('voiceInputPlaceholder')}
                className="min-h-[42px] flex-1 rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] px-3.5 py-2 text-xs text-[#F4F5F7] placeholder-[#9BA3B0]/60 focus:border-[#E07A2F] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!textInput.trim()}
                aria-label={t('send')}
                className="flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#E07A2F]/45 bg-[var(--hf-surface-elevated)] px-4 py-2 text-xs font-semibold text-[#F7B277] transition-colors hover:bg-[var(--hf-surface-hover)] disabled:opacity-40"
              >
                <Send className="size-3.5" />
                <span>{t('send')}</span>
              </button>
            </form>
          )}
        </div>
      )}

      {noticeMsg && !errorMsg && (
        <p className="mt-4 rounded-xl border border-white/[0.08] bg-[var(--hf-surface-inset)] px-4 py-2.5 text-xs text-[#D0D5DD]">
          {noticeMsg}
        </p>
      )}

      {errorMsg && (
        <p
          role="status"
          className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200"
        >
          {errorMsg}
        </p>
      )}
    </section>
  );
}
