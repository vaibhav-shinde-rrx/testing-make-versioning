import { DeviceStatusDot } from "@/components/Devices/DeviceStatusDot"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import type { Device } from "@/lib/mock-devices"
import { formatRelativeLastSeen } from "@/lib/mock-devices"

interface DeviceDetailSheetProps {
  device: Device | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function DetailBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
        {label}
      </p>
      <p className="text-sm break-words">{value}</p>
    </div>
  )
}

export function DeviceDetailSheet({
  device,
  open,
  onOpenChange,
}: DeviceDetailSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
        {device ? (
          <>
            <SheetHeader className="text-left">
              <SheetTitle>{device.name}</SheetTitle>
              <SheetDescription>{device.location}</SheetDescription>
            </SheetHeader>
            <div className="mt-6 space-y-6 px-4 pb-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{device.deviceType}</Badge>
                <DeviceStatusDot status={device.status} />
              </div>
              <div className="grid gap-4 text-sm">
                <div className="grid grid-cols-2 gap-4">
                  <DetailBlock
                    label="Battery"
                    value={
                      device.status === "offline"
                        ? "Unknown"
                        : `${device.batteryPercent}%`
                    }
                  />
                  <DetailBlock
                    label="Signal"
                    value={
                      device.status === "offline"
                        ? "No signal"
                        : `${device.signalStrength}%`
                    }
                  />
                </div>
                <DetailBlock
                  label="Last seen"
                  value={formatRelativeLastSeen(device.lastSeenAt)}
                />
              </div>
              <Separator />
              <div className="space-y-4">
                <DetailBlock label="Firmware" value={device.firmwareVersion} />
                <DetailBlock label="Serial" value={device.serial} />
                <DetailBlock
                  label="Thresholds"
                  value={device.thresholdsSummary}
                />
                <DetailBlock label="Notes" value={device.notes.trim() || "—"} />
              </div>
            </div>
          </>
        ) : (
          <SheetHeader>
            <SheetTitle>Device</SheetTitle>
            <SheetDescription>
              Select a device to view details.
            </SheetDescription>
          </SheetHeader>
        )}
      </SheetContent>
    </Sheet>
  )
}
