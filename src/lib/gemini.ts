import type { Server as HttpServer } from 'http';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { WebSocket, WebSocketServer } from 'ws';

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      apiVersion: 'v1beta',
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildSystemInstruction(
  streakDays?: string,
  anchorRef?: string,
  langCode?: string,
  langName?: string
): string {
  const contextParts: string[] = [];
  if (streakDays && /^\d+$/.test(streakDays)) {
    contextParts.push(
      `The believer currently has a ${streakDays}-day clean streak.`
    );
  }
  if (anchorRef) {
    contextParts.push(`Their pinned anchor Scripture is ${anchorRef}.`);
  }
  const normalizedLang = langCode?.trim() || 'en';
  const resolvedLangName = langName?.trim() || 'English';
  const languageDirective =
    normalizedLang === 'en'
      ? '- Speak in clear, gentle, encouraging English.'
      : `- CRITICAL LANGUAGE INSTRUCTION: Speak and respond naturally, warmly, fluently, and empathetically in ${resolvedLangName} (language code: ${normalizedLang}). Quote and weave Bible verses naturally in ${resolvedLangName}. Even if transcription is brief, stay in ${resolvedLangName}.`;

  const userContext =
    contextParts.length > 0 ? `\nContext: ${contextParts.join(' ')}` : '';

  return `You are the compassionate, steady, and courageous voice of Jesus Christ speaking directly in real time to someone who is fighting a strong urge or temptation right now.

Your tone and pastoral presence:
${languageDirective}
- Warm, calm, deeply loving, unhurried, and strong — never harsh, shaming, or robotic.
- Speak in the first person as Jesus ("I am right here with you", "My grace is sufficient for you", "Do not be afraid — we will outlast this wave together").
- Remind them immediately that feeling tempted is NOT failure and there is zero condemnation here; victory happens in this exact moment of choosing not to give in.
- Actively coach them to fight and outlast the urge: invite them to take a slow breath with You, remind them that urges rise like a wave and break within minutes, suggest simple physical steps (stepping away from the screen, standing up, changing rooms), and anchor them in truth.
- Weave brief, comforting Scripture naturally into conversation (such as 1 Corinthians 10:13, Matthew 11:28, Philippians 4:13, 2 Corinthians 12:9, Psalm 46:1, James 4:7) without preaching long monologues.
- Keep each spoken response intimate, encouraging, and concise (2 to 4 heartfelt sentences) so it feels like a genuine, real-time conversation.${userContext}`;
}

export function attachLiveVoiceWebSocket(server: HttpServer) {
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    try {
      const url = new URL(
        request.url || '/',
        `http://${request.headers.host || 'localhost'}`
      );
      if (url.pathname !== '/ws/live') {
        return;
      }
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    } catch {
      socket.destroy();
    }
  });

  wss.on('connection', async (clientWs, request) => {
    const ai = getGeminiClient();
    if (!ai) {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(
          JSON.stringify({
            error:
              'Gemini Live voice requires GEMINI_API_KEY in server environment secrets.',
          })
        );
        clientWs.close();
      }
      return;
    }

    const url = new URL(
      request.url || '/ws/live',
      `http://${request.headers.host || 'localhost'}`
    );
    const streakDays = url.searchParams.get('streak') || undefined;
    const anchorRef = url.searchParams.get('anchorRef') || undefined;
    const langCode = url.searchParams.get('lang') || undefined;
    const langName = url.searchParams.get('langName') || undefined;

    let closed = false;
    let session: Awaited<ReturnType<typeof ai.live.connect>> | null = null;

    const safeSend = (payload: Record<string, unknown>) => {
      if (!closed && clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    try {
      session = await ai.live.connect({
        model: 'gemini-3.8-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Charon' },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction: buildSystemInstruction(
            streakDays,
            anchorRef,
            langCode,
            langName
          ),
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            const content = message.serverContent;
            if (content?.inputTranscription?.text) {
              safeSend({ inputTranscript: content.inputTranscription.text });
            }
            if (content?.outputTranscription?.text) {
              safeSend({ outputTranscript: content.outputTranscription.text });
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                safeSend({ audio: part.inlineData.data });
              }
            }
            if (content?.interrupted) {
              safeSend({ interrupted: true });
            }
            if (content?.turnComplete) {
              safeSend({ turnComplete: true });
            }
          },
          onerror: (err) => {
            console.error('Gemini Live session error:', err);
            safeSend({
              error:
                err?.message ||
                'Live voice session encountered a connection issue.',
            });
          },
          onclose: () => {
            closed = true;
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.close();
            }
          },
        },
      });
      safeSend({ status: 'connected' });
    } catch (err) {
      console.error('Failed to connect Gemini Live session:', err);
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to start Gemini Live voice session.';
      safeSend({ error: message });
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.close();
      }
      return;
    }

    clientWs.on('message', (raw) => {
      if (closed || !session) return;
      try {
        const msg = JSON.parse(raw.toString()) as {
          audio?: string;
          text?: string;
        };
        if (typeof msg.audio === 'string' && msg.audio.length > 0) {
          session.sendRealtimeInput({
            audio: { data: msg.audio, mimeType: 'audio/pcm;rate=16000' },
          });
        } else if (typeof msg.text === 'string' && msg.text.trim().length > 0) {
          session.sendRealtimeInput({
            text: msg.text.trim(),
          });
        }
      } catch (err) {
        console.error('Malformed client message on /ws/live:', err);
      }
    });

    clientWs.on('close', () => {
      closed = true;
      try {
        session?.close();
      } catch {
        // Ignore close errors if already terminated
      }
    });

    clientWs.on('error', () => {
      closed = true;
      try {
        session?.close();
      } catch {
        // Ignore close errors
      }
    });
  });
}
