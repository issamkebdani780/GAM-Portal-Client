import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5.5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-sm border border-transparent px-2 text-xs leading-none font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        // Brand tint: "Actif", positive states.
        default: "bg-brand/10 text-brand-dark [a]:hover:bg-brand/15",
        // Neutral: "Suspendu", informative states.
        secondary: "bg-muted text-foreground [a]:hover:bg-border",
        outline: "border-input text-muted-foreground [a]:hover:bg-muted",
        // Lime with dark text: small highlight, e.g. "À renouveler".
        highlight: "bg-brand-accent text-brand-accent-foreground",
        // Red: deadlines and errors only.
        destructive: "bg-danger/10 text-danger [a]:hover:bg-danger/15",
        solid: "bg-brand text-brand-foreground [a]:hover:bg-brand-dark",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
