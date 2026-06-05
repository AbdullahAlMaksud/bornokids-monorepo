import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  className?: string
}

export function SectionHeader({ eyebrow, title, description, className }: SectionHeaderProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {eyebrow ? (
        <p className="text-sm font-black uppercase tracking-wide text-primary">{eyebrow}</p>
      ) : null}
      <h2 className="font-heading text-3xl font-black leading-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base font-medium leading-7 text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}
