import { Mail } from "lucide-react";

import { Input } from "@/components/ui/input";

export function EmailInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
      <Input {...props} type="email" className="pl-10" />
    </div>
  );
}
