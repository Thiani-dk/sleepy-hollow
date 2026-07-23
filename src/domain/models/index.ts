export type StationSource = "arc_ride" | "google_places" | "manual" | "driver_report";

export type StationType = "battery_swap" | "charging_point";

export interface Station {
  id: string;
  name: string;
  type: StationType;
  source: StationSource;
  /** True once a human has confirmed this station actually exists & is where it says */
  verified: boolean;

  lat: number;
  lng: number;
  area: string;              // human-readable area/neighbourhood, for chat replies
  address?: string;

  /** Path/URL to the high-def verification photo, once one exists (see vision.md) */
  photoUrl?: string;

  operator?: string;         // e.g. "Arc Ride", or a private owner's name
  notes?: string;

  createdAt: Date;
  updatedAt: Date;
}

export interface Driver {
  id: string;
  phone: string;
  /** Areas this driver has told chaji they frequent, most recent first */
  frequentAreas: string[];
}
