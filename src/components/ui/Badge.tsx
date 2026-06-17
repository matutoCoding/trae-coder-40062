import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "primary" | "info";
  className?: string;
}

const variants = {
  default: "bg-neutral-100 text-neutral-700",
  success: "bg-success-50 text-success-700",
  warning: "bg-warning-50 text-warning-700",
  danger: "bg-danger-50 text-danger-700",
  primary: "bg-primary-50 text-primary-700",
  info: "bg-sky-50 text-sky-700",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span className={cn("pcb-badge", variants[variant], className)}>
      {children}
    </span>
  );
}
