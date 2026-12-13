import { cn } from "@/lib/utils";

// Text wordmark until GAM sends the logo files.
// tone "onLight" for white backgrounds, "onDark" for the brand-dark sidebar.
export function Wordmark({
  tone = "onLight",
  className,
}: {
  tone?: "onLight" | "onDark";
  className?: string;
}) {
  return (
    <span
      dir="ltr"
      className={cn(
        "inline-flex items-center gap-2 text-[15px] leading-none whitespace-nowrap",
        tone === "onLight" ? "text-brand-dark" : "text-white",
        className
      )}
    >
      <span aria-hidden className="h-4 w-1 rounded-[1px] bg-brand-accent" />
      <span className="font-bold tracking-wide">GAM</span>
      <span className={tone === "onLight" ? "text-muted-foreground" : "text-white/75"}>Assurances</span>
    </span>
  );
}
