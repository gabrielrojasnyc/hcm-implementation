'use client';

import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from './app-sidebar';
import { Header } from './header';
import { CommandPalette } from './command-palette';
import { AgentSidebar } from './agent-sidebar';
import { useImplementationStore } from '@/stores';
import { useSeedData } from '@/hooks/use-seed-data';
import { motion, AnimatePresence } from 'framer-motion';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { agentSidebarOpen } = useImplementationStore();

  // Load demo data on app initialization
  useSeedData();

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="flex flex-col min-h-screen">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <motion.main
            className="flex-1 overflow-auto"
            animate={{
              marginRight: agentSidebarOpen ? 400 : 0,
            }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30,
            }}
          >
            <div className="p-6">{children}</div>
          </motion.main>

          <AnimatePresence>
            {agentSidebarOpen && <AgentSidebar />}
          </AnimatePresence>
        </div>
      </SidebarInset>
      <CommandPalette />
    </SidebarProvider>
  );
}
