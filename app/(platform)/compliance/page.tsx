'use client';

import { ShieldCheck } from 'lucide-react';

export default function CompliancePage() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
        <ShieldCheck className="h-8 w-8 text-primary" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Compliance & Sign-off</h1>
      <p className="text-muted-foreground max-w-md">
        Review compliance requirements, validate configurations, and prepare
        for go-live with AI-powered risk assessment. Coming soon!
      </p>
    </div>
  );
}
