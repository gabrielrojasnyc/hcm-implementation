'use client';

import { MessageSquare } from 'lucide-react';

export default function DiscoveryPage() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
        <MessageSquare className="h-8 w-8 text-primary" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Discovery Phase</h1>
      <p className="text-muted-foreground max-w-md">
        The Discovery phase helps gather your organization&apos;s requirements through
        an interactive conversation with the AI agent. Coming soon!
      </p>
    </div>
  );
}
