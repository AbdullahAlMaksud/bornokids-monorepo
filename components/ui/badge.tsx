import * as React from "react"

import { cn } from "@/lib/utils"

function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center rounded-full border border-transparent bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Badge }
