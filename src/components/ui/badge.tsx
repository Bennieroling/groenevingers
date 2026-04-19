import type * as React from "react"

import { cn } from "@/lib/utils"

function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-foreground/80 uppercase",
        className,
      )}
      {...props}
    />
  )
}

export { Badge }
