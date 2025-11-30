'use client';

import { motion } from 'framer-motion';
import { getContextualSuggestions } from '@/lib/mock-ai';
import { useImplementationStore } from '@/stores';

interface AgentSuggestionChipsProps {
  onSelect: (suggestion: string) => void;
}

export function AgentSuggestionChips({ onSelect }: AgentSuggestionChipsProps) {
  const { currentContext, jobProfiles } = useImplementationStore();
  const suggestions = getContextualSuggestions(currentContext, jobProfiles.length > 0);

  return (
    <div className="px-4 py-3 border-t border-border">
      <p className="text-xs text-muted-foreground mb-2">Suggestions</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <motion.button
            key={suggestion}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelect(suggestion)}
            className="text-xs px-3 py-1.5 rounded-full border border-border bg-background hover:bg-muted hover:border-primary/50 transition-all duration-200"
          >
            {suggestion}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
