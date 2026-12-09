'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Bot, User, Loader2, Info, RotateCcw } from 'lucide-react';
import { useTranslation } from '@/lib/i18n/client';
import { Button } from '@/components/ui/button';
import type { ChatMessage, App } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatInterfaceProps {
  app: App;
}

// ==================================================================
// PUNTO DE INTEGRACIÓN: Esta función es la única que se debe
// modificar para conectar la Edge Function de Supabase.
// Actualmente usa la API interna con streaming real del LLM.
// ==================================================================
async function sendMessageToAI(
  messages: { role: string; content: string }[],
  systemPrompt: string,
  onChunk: (text: string) => void,
  signal?: AbortSignal
): Promise<string> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, systemPrompt }),
    signal,
  });

  if (!response?.ok) {
    throw new Error(`Error ${response?.status ?? 'desconocido'}`);
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error('No se pudo leer la respuesta');

  const decoder = new TextDecoder();
  let full = '';
  let partialRead = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    partialRead += decoder.decode(value, { stream: true });
    const lines = partialRead.split('\n');
    partialRead = lines.pop() ?? '';
    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6);
        if (data === '[DONE]') return full;
        try {
          const parsed = JSON.parse(data);
          const delta = parsed?.choices?.[0]?.delta?.content ?? '';
          if (delta) {
            full += delta;
            onChunk(full);
          }
        } catch {
          // skip
        }
      }
    }
  }
  return full;
}

export function ChatInterface({ app }: ChatInterfaceProps) {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const scrollToBottom = useCallback(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingContent, scrollToBottom]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setStreamingContent('');

    try {
      abortRef.current = new AbortController();
      const history = [...messages, userMsg].map((m) => ({ role: m.role, content: m.content }));

      const fullResponse = await sendMessageToAI(
        history,
        app?.system_prompt ?? '',
        (partial) => setStreamingContent(partial),
        abortRef.current.signal
      );

      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now()}-resp`,
        role: 'assistant',
        content: fullResponse,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
      setStreamingContent('');
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        const errorMsg: ChatMessage = {
          id: `msg-${Date.now()}-err`,
          role: 'assistant',
          content: `❌ Error: ${err?.message ?? 'Error desconocido'}`,
          timestamp: Date.now(),
        };
        setMessages((prev) => [...prev, errorMsg]);
        setStreamingContent('');
      }
    } finally {
      setIsTyping(false);
      abortRef.current = null;
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleNewChat = () => {
    abortRef.current?.abort();
    setMessages([]);
    setStreamingContent('');
    setIsTyping(false);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto">
      {/* Info bar */}
      <div className="flex items-center justify-between gap-2 px-4 py-2 bg-accent/50 rounded-t-xl border border-b-0 border-border">
        <div className="flex items-center gap-2 text-sm text-accent-foreground">
          <Info className="h-4 w-4" />
          <span>{t?.chatMockNotice ?? ''}</span>
        </div>
        <Button variant="ghost" size="xs" onClick={handleNewChat} className="shrink-0">
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline ml-1">{t?.newChat ?? 'Nueva conversación'}</span>
        </Button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto chat-scroll rounded-none border border-border bg-background p-4 space-y-4"
      >
        {messages.length === 0 && !isTyping && (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
            <Bot className="h-12 w-12 mb-3 text-primary/40" />
            <p className="text-sm">{t?.chatEmpty ?? 'Escribe un mensaje para comenzar la conversación.'}</p>
          </div>
        )}

        <AnimatePresence mode="popLayout">
          {messages.map((msg: ChatMessage) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border text-card-foreground'
                }`}
              >
                {msg.content}
              </div>
              {msg.role === 'user' && (
                <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <User className="h-4 w-4 text-secondary-foreground" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Streaming response */}
        {isTyping && streamingContent && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3 justify-start"
          >
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <div className="max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed bg-card border border-border text-card-foreground whitespace-pre-wrap">
              {streamingContent}
              <span className="inline-block w-1.5 h-4 bg-primary/60 ml-0.5 animate-pulse" />
            </div>
          </motion.div>
        )}

        {/* Typing indicator */}
        {isTyping && !streamingContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Loader2 className="h-4 w-4 animate-spin" />
            {t?.chatTyping ?? 'Generando respuesta…'}
          </motion.div>
        )}
      </div>

      {/* Input area */}
      <div className="border border-t-0 border-border rounded-b-xl bg-card p-3">
        <div className="flex gap-2 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t?.chatPlaceholder ?? 'Escribe tu mensaje…'}
            rows={1}
            className="flex-1 resize-none rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring min-h-[42px] max-h-[120px]"
            style={{ overflow: 'auto' }}
            disabled={isTyping}
            aria-label={t?.chatPlaceholder ?? 'Mensaje'}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            size="default"
            className="shrink-0"
            aria-label={t?.chatSend ?? 'Enviar'}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
