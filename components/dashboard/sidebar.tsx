import { SidebarContent } from "@/components/dashboard/sidebar-content";
import { cn } from "@/lib/utils";

export function DashboardSidebar({
  businessName,
  businessCategory,
  userName,
  demo,
  collapsed,
  onToggleCollapse,
}: {
  businessName: string;
  businessCategory: string;
  userName: string;
  demo: boolean;
  collapsed: boolean;
  onToggleCollapse: () => void;
}) {
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 border-r border-sidebar-border bg-white transition-all duration-200 lg:block",
        collapsed ? "w-[76px]" : "w-[248px]",
      )}
    >
      <SidebarContent
        businessName={businessName}
        businessCategory={businessCategory}
        userName={userName}
        demo={demo}
        collapsed={collapsed}
        onToggleCollapse={onToggleCollapse}
      />
    </aside>
  );
}
