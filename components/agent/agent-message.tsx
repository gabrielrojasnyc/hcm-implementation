'use client';

import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { AgentMessage as AgentMessageType } from '@/stores/types';
import { cn } from '@/lib/utils';
import { Compass, User } from 'lucide-react';

interface AgentMessageProps {
  message: AgentMessageType;
}

export function AgentMessage({ message }: AgentMessageProps) {
  const isAssistant = message.role === 'assistant';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'flex gap-3',
        !isAssistant && 'flex-row-reverse'
      )}
    >
      <div
        className={cn(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
          isAssistant ? 'bg-primary/10' : 'bg-muted'
        )}
      >
        {isAssistant ? (
          <Compass className="h-4 w-4 text-primary" />
        ) : (
          <User className="h-4 w-4 text-muted-foreground" />
        )}
      </div>

      <div
        className={cn(
          'flex-1 space-y-2 rounded-lg px-4 py-3',
          isAssistant ? 'bg-muted/50' : 'bg-primary/10'
        )}
      >
        <div className="text-sm leading-relaxed prose prose-sm prose-invert max-w-none prose-p:my-1 prose-ul:my-1 prose-li:my-0 prose-headings:text-foreground prose-headings:font-semibold prose-strong:text-foreground prose-strong:font-semibold">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>

        {message.metadata?.suggestions && message.metadata.suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {message.metadata.suggestions.map((suggestion) => (
              <button
                key={suggestion.id}
                className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              >
                {suggestion.text}
              </button>
            ))}
          </div>
        )}

        {message.metadata?.generatedJobs && message.metadata.generatedJobs.length > 0 && (
          <div className="pt-2 border-t border-border mt-2">
            <p className="text-xs text-muted-foreground mb-2">
              Generated {message.metadata.generatedJobs.length} job profiles
            </p>
          </div>
        )}

        <span className="text-[10px] text-muted-foreground">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      </div>
    </motion.div>
  );
}
