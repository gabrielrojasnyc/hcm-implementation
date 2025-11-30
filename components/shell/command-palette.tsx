'use client';

import { useEffect, useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { useImplementationStore } from '@/stores';
import { mainNavItems } from '@/config/navigation';
import {
  Compass,
  Plus,
  FileText,
  Settings,
} from 'lucide-react';

export function CommandPalette() {
  const router = useRouter();
  const { commandPaletteOpen, setCommandPaletteOpen, toggleAgentSidebar } = useImplementationStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    },
    [commandPaletteOpen, setCommandPaletteOpen]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const runCommand = useCallback(
    (command: () => void) => {
      setCommandPaletteOpen(false);
      command();
    },
    [setCommandPaletteOpen]
  );

  // Don't render until mounted to avoid hydration mismatch with Radix IDs
  if (!mounted) return null;

  return (
    <CommandDialog open={commandPaletteOpen} onOpenChange={setCommandPaletteOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => runCommand(toggleAgentSidebar)}>
            <Compass className="mr-2 h-4 w-4" />
            <span>Toggle AI Agent</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push('/hr-foundation/job-architecture'))}>
            <Plus className="mr-2 h-4 w-4" />
            <span>Create Job Profile</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push('/discovery'))}>
            <FileText className="mr-2 h-4 w-4" />
            <span>Start Discovery Session</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Navigation">
          {mainNavItems.map((item) => (
            <CommandItem
              key={item.href}
              onSelect={() => runCommand(() => router.push(item.href))}
            >
              <item.icon className="mr-2 h-4 w-4" />
              <span>{item.title}</span>
            </CommandItem>
          ))}
        </CommandGroup>

        {mainNavItems
          .filter((item) => item.children)
          .map((item) => (
            <CommandGroup key={item.href} heading={item.title}>
              {item.children?.map((child) => (
                <CommandItem
                  key={child.href}
                  onSelect={() => runCommand(() => router.push(child.href))}
                >
                  <child.icon className="mr-2 h-4 w-4" />
                  <span>{child.title}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}

        <CommandSeparator />

        <CommandGroup heading="Settings">
          <CommandItem>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
