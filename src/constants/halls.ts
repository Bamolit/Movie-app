export type Hall = {
  rows: number;
  columns: number;
  aislesAfter: number[];
  removed: string[];
  vipRows: string[];
};

export type HallId = "A" | "B" | "C" | "D" | "E";

export const HALLS: Record<HallId, Hall> = {
  A: {
    rows: 8,
    columns: 12,
    aislesAfter: [6],
    removed: [],
    vipRows: ["G", "H"],
  },
  B: {
    rows: 10,
    columns: 14,
    aislesAfter: [4, 10],
    removed: ["A1", "A2", "A13", "A14", "B1", "B14"],
    vipRows: ["E", "F"],
  },
  C: {
    rows: 6,
    columns: 10,
    aislesAfter: [],
    removed: [],
    vipRows: ["A", "F"],
  },
  D: {
    rows: 8,
    columns: 10,
    aislesAfter: [5],
    removed: [],
    vipRows: ["G", "H"],
  },
  E: {
    rows: 7,
    columns: 12,
    aislesAfter: [6],
    removed: [],
    vipRows: ["F", "G"],
  },
};

export const hallIds = Object.keys(HALLS) as HallId[];

export const SHOWTIMES = ["10:00", "13:00", "16:00", "19:00"];
