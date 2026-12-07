"use client";

import * as React from "react";

import { DemoBanner } from "@/components/dashboard/demo-banner";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardTopbar } from "@/components/dashboard/topbar";
import type { AppContext } from "@/lib/types";

export function DashboardShell({
  ctx,
  children,
}: {
  ctx: AppContext;
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = React.useState(false);

  const businessName = ctx.business?.name ?? "Your business";
  const businessCategory = ctx.business?.category || "Profile setup needed";
  const userName = ctx.user?.name ?? "Guest";
  const userEmail = ctx.user?.email ?? "";

  return (
    <div className="min-h-screen bg-background lg:flex">
      <DashboardSidebar
        businessName={businessName}
        businessCategory={businessCategory}
        userName={userName}
        demo={ctx.demo}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar
          userName={userName}
          userEmail={userEmail}
          businessName={businessName}
          businessCategory={businessCategory}
          demo={ctx.demo}
        />

        {ctx.demo && <DemoBanner />}

        <main className="relative flex-1">
          <div className="relative mx-auto w-full max-w-[1260px] px-4 py-5 sm:px-6 sm:py-6 lg:px-7">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
