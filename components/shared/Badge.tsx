interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "danger" | "warning" | "info";
}

const variantClasses: Record<string, string> = {
  default: "bg-border text-foreground",
  success: "bg-positive/15 text-positive",
  danger: "bg-negative/15 text-negative",
  warning: "bg-amber-500/15 text-amber-400",
  info: "bg-accent/15 text-accent",
};

export default function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}
