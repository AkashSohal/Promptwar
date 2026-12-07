import { redirect } from "next/navigation";

import { DashboardShell } from "@/components/dashboard/shell";
import { getAppContext } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ctx = await getAppContext();

  if (ctx.configured && !ctx.user) {
    redirect("/login?next=/dashboard");
  }

  return <DashboardShell ctx={ctx}>{children}</DashboardShell>;
}
