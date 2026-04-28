import { EllipsisVertical } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import useCustomToast from "@/hooks/useCustomToast"
import type { Device } from "@/lib/mock-devices"

interface DeviceActionsMenuProps {
  device: Device
  onView: (device: Device) => void
}

export function DeviceActionsMenu({ device, onView }: DeviceActionsMenuProps) {
  const [open, setOpen] = useState(false)
  const { showSuccessToast } = useCustomToast()

  const handleView = () => {
    onView(device)
    setOpen(false)
  }

  const handleMuteAlerts = () => {
    showSuccessToast(`Alerts muted for ${device.name} (mock).`)
    setOpen(false)
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0"
          onClick={(e) => e.stopPropagation()}
          type="button"
          aria-label={`Actions for ${device.name}`}
        >
          <EllipsisVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuItem onSelect={handleView}>View</DropdownMenuItem>
        <DropdownMenuItem onSelect={handleMuteAlerts}>
          Mute alerts
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
