'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { X, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AgentMessage } from '@/components/agent/agent-message';
import { AgentInput } from '@/components/agent/agent-input';
import { AgentSuggestionChips } from '@/components/agent/agent-suggestion-chips';
import { AgentThinkingIndicator } from '@/components/agent/agent-thinking-indicator';
import { useImplementationStore } from '@/stores';
import { streamResponse } from '@/lib/mock-ai';

export function AgentSidebar() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [streamingContent, setStreamingContent] = useState('');

  const {
    toggleAgentSidebar,
    messages,
    isStreaming,
    isThinking,
    addMessage,
    setStreaming,
    setThinking,
  } = useImplementationStore();

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingContent]);

  const handleSendMessage = useCallback(async (content: string) => {
    // Add user message
    addMessage({ role: 'user', content });

    // Start thinking state
    setThinking(true);
    setStreaming(true);

    // Simulate AI response with streaming
    let fullResponse = '';
    setStreamingContent('');

    try {
      // Small delay before starting to stream
      await new Promise((r) => setTimeout(r, 500));
      setThinking(false);

      for await (const chunk of streamResponse(content)) {
        fullResponse += chunk;
        setStreamingContent(fullResponse);
      }

      // Add the complete response as a message
      addMessage({
        role: 'assistant',
        content: fullResponse,
      });
    } finally {
      setStreaming(false);
      setStreamingContent('');
    }
  }, [addMessage, setStreaming, setThinking]);

  const handleStop = useCallback(() => {
    setStreaming(false);
    setThinking(false);
    if (streamingContent) {
      addMessage({
        role: 'assistant',
        content: streamingContent + ' [stopped]',
      });
      setStreamingContent('');
    }
  }, [streamingContent, addMessage, setStreaming, setThinking]);

  const handleSuggestionSelect = useCallback((suggestion: string) => {
    handleSendMessage(suggestion);
  }, [handleSendMessage]);

  return (
    <motion.aside
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed right-0 top-0 bottom-0 w-[400px] bg-background border-l border-border flex flex-col z-40"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Compass className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Implementation Agent</h3>
            <p className="text-xs text-muted-foreground">
              {isStreaming
                ? 'Responding...'
                : isThinking
                  ? 'Thinking...'
                  : 'Ready to help'}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={toggleAgentSidebar}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1" ref={scrollRef}>
        <div className="p-4 space-y-4">
          {messages.length === 0 && !isStreaming && (
            <div className="text-center py-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mx-auto mb-4">
                <Compass className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Hi! I&apos;m your Implementation Agent</h4>
              <p className="text-sm text-muted-foreground">
                I can help you generate job profiles, build org structures, and configure your HCM system.
              </p>
            </div>
          )}

          {messages.map((message) => (
            <AgentMessage key={message.id} message={message} />
          ))}

          {isThinking && <AgentThinkingIndicator />}

          {streamingContent && !isThinking && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Compass className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 rounded-lg bg-muted/50 px-4 py-3">
                <div className="text-sm leading-relaxed prose prose-sm prose-invert max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0 prose-headings:text-foreground prose-headings:font-semibold prose-strong:text-foreground prose-strong:font-semibold">
                  <ReactMarkdown>{streamingContent}</ReactMarkdown>
                  <span className="inline-block w-2 h-4 bg-primary/60 animate-pulse ml-0.5" />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </ScrollArea>

      {/* Suggestions */}
      <AgentSuggestionChips onSelect={handleSuggestionSelect} />

      {/* Input */}
      <AgentInput
        onSend={handleSendMessage}
        isStreaming={isStreaming}
        onStop={handleStop}
      />
    </motion.aside>
  );
}
