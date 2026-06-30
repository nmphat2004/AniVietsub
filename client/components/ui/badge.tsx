interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "info" | "purple";
  size?: "sm" | "md";
}

export function Badge({
  children,
  variant = "default",
  size = "sm",
}: BadgeProps) {
  const variants = {
    default: "bg-zinc-700 text-zinc-300",
    success: "bg-green-500/20 text-green-400 border border-green-500/30",
    warning: "bg-orange-500/20 text-orange-400 border border-orange-500/30",
    info: "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30",
    purple: "bg-purple-500/20 text-purple-400 border border-purple-500/30",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  return (
    <span
      className={`inline-flex items-center rounded-md font-medium ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </span>
  );
}
