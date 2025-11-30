'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useImplementationStore } from '@/stores';
import { Compass, Command } from 'lucide-react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

// Simple breadcrumb component since we may not have it installed
function SimpleBreadcrumb({ pathname }: { pathname: string }) {
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return <span className="text-sm text-muted-foreground">Dashboard</span>;
  }

  return (
    <nav className="flex items-center gap-2 text-sm">
      <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">
        Home
      </a>
      {segments.map((segment, index) => {
        const href = '/' + segments.slice(0, index + 1).join('/');
        const isLast = index === segments.length - 1;
        const label = segment
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');

        return (
          <span key={href} className="flex items-center gap-2">
            <span className="text-muted-foreground">/</span>
            {isLast ? (
              <span className="text-foreground font-medium">{label}</span>
            ) : (
              <a href={href} className="text-muted-foreground hover:text-foreground transition-colors">
                {label}
              </a>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export function Header() {
  const pathname = usePathname();
  const { toggleAgentSidebar, agentSidebarOpen, toggleCommandPalette } = useImplementationStore();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="h-6" />

      <SimpleBreadcrumb pathname={pathname} />

      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="hidden md:flex items-center gap-2 text-muted-foreground"
          onClick={toggleCommandPalette}
        >
          <Command className="h-3 w-3" />
          <span className="text-xs">Search...</span>
          <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
            <span className="text-xs">⌘</span>K
          </kbd>
        </Button>

        <Button
          variant={agentSidebarOpen ? 'default' : 'outline'}
          size="sm"
          onClick={toggleAgentSidebar}
          className="gap-2"
        >
          <Compass className="h-4 w-4" />
          <span className="hidden sm:inline">Agent</span>
        </Button>
      </div>
    </header>
  );
}
