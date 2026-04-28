import type { DeviceStatus } from "@/lib/mock-devices"
import { cn } from "@/lib/utils"

interface DeviceStatusDotProps {
  status: DeviceStatus
  className?: string
}

const statusLabel: Record<DeviceStatus, string> = {
  online: "Online",
  offline: "Offline",
  warning: "Needs attention",
}

export function DeviceStatusDot({ status, className }: DeviceStatusDotProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-2", className)}
      role="status"
      aria-label={statusLabel[status]}
    >
      <span
        className={cn("size-2 shrink-0 rounded-full", {
          "bg-emerald-500": status === "online",
          "bg-amber-500": status === "warning",
          "bg-muted-foreground/60": status === "offline",
        })}
        aria-hidden
      />
      <span className="text-muted-foreground text-sm capitalize" aria-hidden>
        {status === "warning" ? "Warning" : status}
      </span>
    </span>
  )
}
