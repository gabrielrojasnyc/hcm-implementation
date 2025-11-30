'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { mainNavItems } from '@/config/navigation';
import { useImplementationStore } from '@/stores';
import { cn } from '@/lib/utils';
import { ChevronRight, Settings, Zap } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useState, useEffect } from 'react';

export function AppSidebar() {
  const pathname = usePathname();
  const { phaseStatus } = useImplementationStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getStatusIndicator = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="status-dot status-dot-completed" />;
      case 'in-progress':
        return <span className="status-dot status-dot-progress" />;
      case 'blocked':
        return <span className="status-dot status-dot-blocked" />;
      default:
        return null; // Don't show anything for not-started
    }
  };

  const getProgressPercent = (item: typeof mainNavItems[0]) => {
    if (!item.children) return 0;
    // Simulate progress based on which items have been visited
    const completedCount = item.children.filter(
      (child) => phaseStatus[item.phase || ''] === 'completed'
    ).length;
    return Math.round((completedCount / item.children.length) * 100);
  };

  return (
    <Sidebar className="sidebar-refined">
      {/* Header with refined logo */}
      <SidebarHeader className="sidebar-header-refined">
        <Link href="/" className="sidebar-logo-link group">
          <div className="sidebar-logo-icon">
            <Zap className="h-4 w-4 text-white" strokeWidth={2.5} />
            <div className="sidebar-logo-glow" />
          </div>
          <div className="flex flex-col">
            <span className="sidebar-logo-title">HCM Platform</span>
            <span className="sidebar-logo-subtitle">Implementation Console</span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="sidebar-content-refined">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="sidebar-menu-refined">
              {mainNavItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                const hasChildren = item.children && item.children.length > 0;
                const status = item.phase ? phaseStatus[item.phase] : null;

                if (hasChildren) {
                  // Render static version during SSR to avoid hydration mismatch with Radix IDs
                  if (!mounted) {
                    return (
                      <SidebarMenuItem key={item.href} className="sidebar-menu-item-parent">
                        <SidebarMenuButton
                          className={cn(
                            'sidebar-menu-button-parent',
                            isActive && 'sidebar-menu-button-active'
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span className="sidebar-icon-wrapper">
                              <item.icon className="h-4 w-4" />
                            </span>
                            <span className="sidebar-item-label">{item.title}</span>
                          </span>
                          <span className="flex items-center gap-2">
                            {status && getStatusIndicator(status)}
                            <ChevronRight className="sidebar-chevron h-4 w-4" />
                          </span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  }

                  return (
                    <Collapsible
                      key={item.href}
                      defaultOpen={isActive}
                      className="sidebar-collapsible"
                    >
                      <SidebarMenuItem className="sidebar-menu-item-parent">
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton
                            className={cn(
                              'sidebar-menu-button-parent',
                              isActive && 'sidebar-menu-button-active'
                            )}
                          >
                            <span className="flex items-center gap-3">
                              <span className="sidebar-icon-wrapper">
                                <item.icon className="h-4 w-4" />
                              </span>
                              <span className="sidebar-item-label">{item.title}</span>
                            </span>
                            <span className="flex items-center gap-2">
                              {status && getStatusIndicator(status)}
                              <ChevronRight className="sidebar-chevron h-4 w-4" />
                            </span>
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub className="sidebar-menu-sub-refined">
                            {item.children?.map((child) => {
                              const isChildActive = pathname === child.href;
                              return (
                                <SidebarMenuSubItem key={child.href} className="sidebar-sub-item">
                                  <SidebarMenuSubButton
                                    asChild
                                    className={cn(
                                      'sidebar-sub-button',
                                      isChildActive && 'sidebar-sub-button-active'
                                    )}
                                  >
                                    <Link href={child.href}>
                                      <child.icon className="h-3.5 w-3.5 opacity-60" />
                                      <span>{child.title}</span>
                                    </Link>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              );
                            })}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  );
                }

                return (
                  <SidebarMenuItem key={item.href} className="sidebar-menu-item-single">
                    <SidebarMenuButton
                      asChild
                      className={cn(
                        'sidebar-menu-button-single',
                        isActive && 'sidebar-menu-button-active'
                      )}
                    >
                      <Link href={item.href}>
                        <span className="flex items-center gap-3">
                          <span className="sidebar-icon-wrapper">
                            <item.icon className="h-4 w-4" />
                          </span>
                          <span className="sidebar-item-label">{item.title}</span>
                        </span>
                        {status && getStatusIndicator(status)}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="sidebar-footer-refined">
        <div className="sidebar-footer-divider" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="sidebar-settings-button">
              <button className="w-full">
                <span className="sidebar-icon-wrapper sidebar-icon-wrapper-sm">
                  <Settings className="h-4 w-4" />
                </span>
                <span>Settings</span>
              </button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {/* Version indicator */}
        <div className="sidebar-version">
          <span>v1.0.0</span>
          <span className="sidebar-version-dot" />
          <span>Production</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
