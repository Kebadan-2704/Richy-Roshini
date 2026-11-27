import fs from "fs";
import path from "path";

const interactionsFile = path.join(process.cwd(), "data", "interactions.json");

export interface SongRequest {
  id: string;
  title: string;
  artist: string;
  createdAt: string;
}

export interface TimeCapsuleEntry {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

export interface RegistrySignature {
  id: string;
  name: string;
  createdAt: string;
}

export interface InteractionsState {
  bellsCount: number;
  poll1Counts: [number, number];
  poll2Counts: [number, number];
  cakeCounts: [number, number, number];
  lanterns: { id: string; text: string; x: number; y: number }[];
  treeLeaves: { id: string; initials: string; color: string; x: number; y: number }[];
  songRequests: SongRequest[];
  timeCapsules: TimeCapsuleEntry[];
  signatures: RegistrySignature[];
}

const defaultState: InteractionsState = {
  bellsCount: 0,
  poll1Counts: [0, 0],
  poll2Counts: [0, 0],
  cakeCounts: [0, 0, 0],
  lanterns: [],
  treeLeaves: [],
  songRequests: [],
  timeCapsules: [],
  signatures: [],
};

// Non-overlapping leaf placement slots around tree canopy
export const leafSlots: [number, number][] = [
  [36, 38], [60, 34], [20, 30], [74, 28], [48, 28],
  [28, 16], [64, 14], [42, 48], [56, 48], [16, 42],
  [78, 38], [48, 8], [32, 54], [64, 54],
];

export function readInteractions(): InteractionsState {
  try {
    if (!fs.existsSync(interactionsFile)) {
      fs.mkdirSync(path.dirname(interactionsFile), { recursive: true });
      fs.writeFileSync(interactionsFile, JSON.stringify(defaultState, null, 2), "utf-8");
      return defaultState;
    }
    const raw = fs.readFileSync(interactionsFile, "utf-8");
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

export function writeInteractions(state: InteractionsState): void {
  try {
    fs.mkdirSync(path.dirname(interactionsFile), { recursive: true });
    fs.writeFileSync(interactionsFile, JSON.stringify(state, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save interactions:", err);
  }
}
