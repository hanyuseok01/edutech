import { createId } from "@/lib/studentData";

export type MiniMissionHistory = {
  id: string;
  type: "bus" | "store";
  title: string;
  completedAt: string;
  steps: number;
};

const COUNT_KEY = "haemil_mission_bus_complete_count";
const HISTORY_KEY = "haemil_mission_history";

export function saveMiniMission(record: Omit<MiniMissionHistory, "id" | "completedAt">) {
  if (typeof window === "undefined") return;

  const history = readMiniMissionHistory();
  const nextRecord: MiniMissionHistory = {
    id: createId(`mini-${record.type}`),
    completedAt: new Date().toISOString(),
    ...record
  };

  window.localStorage.setItem(HISTORY_KEY, JSON.stringify([nextRecord, ...history]));

  if (record.type === "bus") {
    const current = Number(window.localStorage.getItem(COUNT_KEY) ?? "0");
    window.localStorage.setItem(COUNT_KEY, String(current + 1));
  }
}

export function readMiniMissionHistory(): MiniMissionHistory[] {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(window.localStorage.getItem(HISTORY_KEY) ?? "[]") as MiniMissionHistory[];
  } catch {
    return [];
  }
}

export function readBusCompleteCount() {
  if (typeof window === "undefined") return 0;
  return Number(window.localStorage.getItem(COUNT_KEY) ?? "0");
}
