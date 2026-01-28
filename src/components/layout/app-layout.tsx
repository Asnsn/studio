'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
} from '@/components/ui/sidebar';
import { SidebarNav } from './sidebar-nav';
import { Header } from './header';
import Link from 'next/link';
import { Bot } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import React from 'react';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const isMobile = useIsMobile();
  
  // By default, the sidebar should be open on desktop.
  const defaultOpen = !isMobile;

  return (
    <SidebarProvider defaultOpen={defaultOpen} open={open} onOpenChange={setOpen}>
      <Sidebar>
        <SidebarHeader className="group-data-[collapsible=icon]:-ml-1">
          <Link href="/" className="flex items-center gap-2">
            <Bot className="h-8 w-8 text-primary" />
            <span className="text-xl font-semibold group-data-[collapsible=icon]:hidden">TechAssist</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarNav />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
