import { MapPin } from "lucide-react"
import { DeviceActionsMenu } from "@/components/Devices/DeviceActionsMenu"
import { DeviceStatusDot } from "@/components/Devices/DeviceStatusDot"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Device } from "@/lib/mock-devices"
import { formatRelativeLastSeen } from "@/lib/mock-devices"

interface DeviceCardProps {
  device: Device
  onSelect: (device: Device) => void
  onViewFromMenu: (device: Device) => void
}

function SignalMeter({
  value,
  isOffline,
}: {
  value: number
  isOffline: boolean
}) {
  const width = isOffline ? 0 : value
  return (
    <div className="space-y-1">
      <div className="text-muted-foreground flex justify-between text-xs">
        <span>Signal</span>
        <span>{isOffline ? "—" : `${value}%`}</span>
      </div>
      <div className="bg-muted h-1.5 overflow-hidden rounded-full">
        <div
          className="bg-primary h-full rounded-full transition-all"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}

export function DeviceCard({
  device,
  onSelect,
  onViewFromMenu,
}: DeviceCardProps) {
  const isOffline = device.status === "offline"

  return (
    <Card
      className="cursor-pointer transition-shadow hover:shadow-md"
      onClick={() => onSelect(device)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect(device)
        }
      }}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
        <div className="min-w-0 flex-1 space-y-1">
          <CardTitle className="text-base leading-tight">
            {device.name}
          </CardTitle>
          <div className="text-muted-foreground flex items-start gap-1.5 text-sm">
            <MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            <span className="line-clamp-2">{device.location}</span>
          </div>
        </div>
        <DeviceActionsMenu device={device} onView={onViewFromMenu} />
      </CardHeader>
      <CardContent className="space-y-3 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{device.deviceType}</Badge>
          <DeviceStatusDot status={device.status} />
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-muted-foreground text-xs">Battery</p>
            <p className="font-medium tabular-nums">
              {isOffline ? "—" : `${device.batteryPercent}%`}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground text-xs">Last seen</p>
            <p className="font-medium">
              {formatRelativeLastSeen(device.lastSeenAt)}
            </p>
          </div>
        </div>
        <SignalMeter value={device.signalStrength} isOffline={isOffline} />
      </CardContent>
      <CardFooter className="text-muted-foreground border-t pt-3 text-xs">
        Open for details — firmware, serial, thresholds
      </CardFooter>
    </Card>
  )
}
