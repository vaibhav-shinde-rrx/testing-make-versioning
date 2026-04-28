export type DeviceStatus = "online" | "offline" | "warning"

export type DeviceType =
  | "Temperature"
  | "Humidity"
  | "Motion"
  | "Gateway"
  | "Air quality"

export interface Device {
  id: string
  name: string
  location: string
  deviceType: DeviceType
  status: DeviceStatus
  batteryPercent: number
  signalStrength: number
  lastSeenAt: string
  firmwareVersion: string
  serial: string
  thresholdsSummary: string
  notes: string
}

export function formatRelativeLastSeen(iso: string): string {
  const then = new Date(iso).getTime()
  const now = Date.now()
  const diffSec = Math.max(0, Math.floor((now - then) / 1000))
  if (diffSec < 60) return "Just now"
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 48) return `${diffHr}h ago`
  const diffDay = Math.floor(diffHr / 24)
  return `${diffDay}d ago`
}

export const INITIAL_MOCK_DEVICES: Device[] = [
  {
    id: "dev-001",
    name: "North hall sensor A",
    location: "Building 1 — Floor 2",
    deviceType: "Temperature",
    status: "online",
    batteryPercent: 92,
    signalStrength: 88,
    lastSeenAt: new Date(Date.now() - 45_000).toISOString(),
    firmwareVersion: "2.4.1",
    serial: "SN-TMP-10021",
    thresholdsSummary: "Alert if > 28°C or < 16°C for 10 minutes.",
    notes: "Calibrated Q1 2026.",
  },
  {
    id: "dev-002",
    name: "Loading dock gateway",
    location: "Warehouse B",
    deviceType: "Gateway",
    status: "online",
    batteryPercent: 100,
    signalStrength: 95,
    lastSeenAt: new Date(Date.now() - 120_000).toISOString(),
    firmwareVersion: "1.9.0",
    serial: "SN-GW-77812",
    thresholdsSummary: "Mesh coordinator; no direct thresholds.",
    notes: "Primary mesh root for east wing.",
  },
  {
    id: "dev-003",
    name: "Cold room humidity",
    location: "Lab — Cold storage",
    deviceType: "Humidity",
    status: "warning",
    batteryPercent: 41,
    signalStrength: 52,
    lastSeenAt: new Date(Date.now() - 900_000).toISOString(),
    firmwareVersion: "2.1.3",
    serial: "SN-HUM-22009",
    thresholdsSummary: "RH 35–55% operational band.",
    notes: "Battery replacement scheduled.",
  },
  {
    id: "dev-004",
    name: "Lobby motion",
    location: "Main entrance",
    deviceType: "Motion",
    status: "online",
    batteryPercent: 78,
    signalStrength: 81,
    lastSeenAt: new Date(Date.now() - 30_000).toISOString(),
    firmwareVersion: "3.0.2",
    serial: "SN-MOT-55102",
    thresholdsSummary: "PIR sensitivity: medium.",
    notes: "",
  },
  {
    id: "dev-005",
    name: "Roof air intake",
    location: "Building 1 — Roof",
    deviceType: "Air quality",
    status: "offline",
    batteryPercent: 12,
    signalStrength: 0,
    lastSeenAt: new Date(Date.now() - 86_400_000).toISOString(),
    firmwareVersion: "1.4.8",
    serial: "SN-AQ-99301",
    thresholdsSummary: "PM2.5 alert > 35 µg/m³.",
    notes: "Last uplink before storm; investigate power.",
  },
  {
    id: "dev-006",
    name: "Server room temp",
    location: "DC — Rack row C",
    deviceType: "Temperature",
    status: "online",
    batteryPercent: 65,
    signalStrength: 90,
    lastSeenAt: new Date(Date.now() - 15_000).toISOString(),
    firmwareVersion: "2.4.1",
    serial: "SN-TMP-10088",
    thresholdsSummary: "Critical if > 27°C sustained.",
    notes: "Tied to HVAC override policy.",
  },
  {
    id: "dev-007",
    name: "Parking P2 motion",
    location: "Parking — Level P2",
    deviceType: "Motion",
    status: "online",
    batteryPercent: 54,
    signalStrength: 67,
    lastSeenAt: new Date(Date.now() - 400_000).toISOString(),
    firmwareVersion: "3.0.2",
    serial: "SN-MOT-55144",
    thresholdsSummary: "Night mode 22:00–06:00.",
    notes: "",
  },
  {
    id: "dev-008",
    name: "Greenhouse humidity",
    location: "Ag shed",
    deviceType: "Humidity",
    status: "online",
    batteryPercent: 88,
    signalStrength: 72,
    lastSeenAt: new Date(Date.now() - 60_000).toISOString(),
    firmwareVersion: "2.1.3",
    serial: "SN-HUM-22077",
    thresholdsSummary: "Target 50–70% RH.",
    notes: "Seasonal setpoint changes weekly.",
  },
  {
    id: "dev-009",
    name: "West perimeter gateway",
    location: "Fence line W",
    deviceType: "Gateway",
    status: "warning",
    batteryPercent: 100,
    signalStrength: 48,
    lastSeenAt: new Date(Date.now() - 180_000).toISOString(),
    firmwareVersion: "1.9.0",
    serial: "SN-GW-77840",
    thresholdsSummary: "Backhaul latency monitored.",
    notes: "Weak LTE backhaul; failover testing.",
  },
  {
    id: "dev-010",
    name: "Cafeteria air",
    location: "Building 2 — L1",
    deviceType: "Air quality",
    status: "online",
    batteryPercent: 71,
    signalStrength: 84,
    lastSeenAt: new Date(Date.now() - 90_000).toISOString(),
    firmwareVersion: "1.5.0",
    serial: "SN-AQ-99344",
    thresholdsSummary: "CO2 alert > 1000 ppm.",
    notes: "Lunch peaks expected.",
  },
  {
    id: "dev-011",
    name: "Elevator machine room",
    location: "Building 1 — MMR",
    deviceType: "Temperature",
    status: "offline",
    batteryPercent: 0,
    signalStrength: 0,
    lastSeenAt: new Date(Date.now() - 172_800_000).toISOString(),
    firmwareVersion: "2.3.0",
    serial: "SN-TMP-10102",
    thresholdsSummary: "Alert if > 40°C.",
    notes: "Possible battery fault.",
  },
  {
    id: "dev-012",
    name: "Quarantine room",
    location: "Clinic — Room 4",
    deviceType: "Humidity",
    status: "online",
    batteryPercent: 95,
    signalStrength: 91,
    lastSeenAt: new Date(Date.now() - 20_000).toISOString(),
    firmwareVersion: "2.1.3",
    serial: "SN-HUM-22101",
    thresholdsSummary: "Strict 40–60% RH.",
    notes: "",
  },
  {
    id: "dev-013",
    name: "Stairwell B motion",
    location: "Stair B — Floors 1–4",
    deviceType: "Motion",
    status: "online",
    batteryPercent: 62,
    signalStrength: 76,
    lastSeenAt: new Date(Date.now() - 200_000).toISOString(),
    firmwareVersion: "3.0.2",
    serial: "SN-MOT-55191",
    thresholdsSummary: "Occupancy-linked lighting.",
    notes: "",
  },
  {
    id: "dev-014",
    name: "Tank farm gateway",
    location: "Tank farm — North",
    deviceType: "Gateway",
    status: "online",
    batteryPercent: 100,
    signalStrength: 93,
    lastSeenAt: new Date(Date.now() - 55_000).toISOString(),
    firmwareVersion: "1.9.0",
    serial: "SN-GW-77855",
    thresholdsSummary: "Explosion-proof enclosure.",
    notes: "ATEX zone 2.",
  },
  {
    id: "dev-015",
    name: "Archive humidity",
    location: "Basement archive",
    deviceType: "Humidity",
    status: "warning",
    batteryPercent: 28,
    signalStrength: 61,
    lastSeenAt: new Date(Date.now() - 600_000).toISOString(),
    firmwareVersion: "2.1.3",
    serial: "SN-HUM-22118",
    thresholdsSummary: "RH stable 45±5%.",
    notes: "Low battery warning threshold crossed.",
  },
  {
    id: "dev-016",
    name: "Loading air quality",
    location: "Warehouse B — Dock",
    deviceType: "Air quality",
    status: "online",
    batteryPercent: 83,
    signalStrength: 79,
    lastSeenAt: new Date(Date.now() - 150_000).toISOString(),
    firmwareVersion: "1.5.0",
    serial: "SN-AQ-99362",
    thresholdsSummary: "Diesel particulate watch during shifts.",
    notes: "",
  },
]

export interface DeviceCreateInput {
  name: string
  location: string
  deviceType: DeviceType
}

export function createMockDevice(input: DeviceCreateInput): Device {
  const id =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `dev-${Date.now()}`
  return {
    id,
    name: input.name.trim(),
    location: input.location.trim(),
    deviceType: input.deviceType,
    status: "online",
    batteryPercent: 100,
    signalStrength: 85,
    lastSeenAt: new Date().toISOString(),
    firmwareVersion: "0.0.0-mock",
    serial: `SN-NEW-${id.slice(0, 8)}`,
    thresholdsSummary: "Default thresholds apply until configured.",
    notes: "Added from Sensor Fleet UI (mock).",
  }
}
