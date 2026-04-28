import { createFileRoute } from "@tanstack/react-router"
import { RadioReceiver, Search } from "lucide-react"
import { useCallback, useState } from "react"

import { AddDevice } from "@/components/Devices/AddDevice"
import { DeviceCard } from "@/components/Devices/DeviceCard"
import { DeviceDetailSheet } from "@/components/Devices/DeviceDetailSheet"
import {
  createMockDevice,
  type Device,
  type DeviceCreateInput,
  INITIAL_MOCK_DEVICES,
} from "@/lib/mock-devices"

export const Route = createFileRoute("/_layout/devices")({
  component: DevicesPage,
  head: () => ({
    meta: [
      {
        title: "Devices - Sensor Fleet",
      },
    ],
  }),
})

function DevicesPage() {
  const [devices, setDevices] = useState<Device[]>(() => [
    ...INITIAL_MOCK_DEVICES,
  ])
  const [selected, setSelected] = useState<Device | null>(null)

  const handleOpenDevice = useCallback((device: Device) => {
    setSelected(device)
  }, [])

  const handleSheetOpenChange = useCallback((open: boolean) => {
    if (!open) {
      setSelected(null)
    }
  }, [])

  const handleAdd = useCallback((input: DeviceCreateInput) => {
    setDevices((prev) => [createMockDevice(input), ...prev])
  }, [])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Devices</h1>
          <p className="text-muted-foreground max-w-xl text-pretty">
            Monitor sensors and connectivity across the fleet.
          </p>
        </div>
        <AddDevice onAdd={handleAdd} />
      </div>

      {devices.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="bg-muted mb-4 rounded-full p-4">
            <Search className="text-muted-foreground size-8" />
          </div>
          <h3 className="text-lg font-semibold">No devices yet</h3>
          <p className="text-muted-foreground">
            Use <span className="font-medium">Add Device</span> above to
            populate the fleet (mock).
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {devices.map((device) => (
            <DeviceCard
              key={device.id}
              device={device}
              onSelect={handleOpenDevice}
              onViewFromMenu={handleOpenDevice}
            />
          ))}
        </div>
      )}

      <p className="text-muted-foreground flex items-center gap-2 text-xs">
        <RadioReceiver className="size-3.5 shrink-0" aria-hidden />
        In-memory mock data only — swap for generated client calls when the API
        exists.
      </p>

      <DeviceDetailSheet
        device={selected}
        open={selected !== null}
        onOpenChange={handleSheetOpenChange}
      />
    </div>
  )
}
