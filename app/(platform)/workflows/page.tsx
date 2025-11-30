'use client';

import { Workflow } from 'lucide-react';

export default function WorkflowsPage() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
        <Workflow className="h-8 w-8 text-primary" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Workflows & Notifications</h1>
      <p className="text-muted-foreground max-w-md">
        Configure workflows, approval chains, and notification templates using
        a visual node-based builder. Coming soon!
      </p>
    </div>
  );
}
