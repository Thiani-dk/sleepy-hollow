/**
 * Turns "I'm around Kasarani" into coordinates, and coordinates into a
 * ranked list of nearby stations. Backed by PostGIS for the actual
 * distance math (ST_DistanceSphere or a geography column + <-> operator) —
 * plain lat/lng math is fine for a first pass but PostGIS is barely more
 * work and avoids getting distance math subtly wrong.
 */
import type { Station } from "../models";

export interface GeoService {
  /**
   * Resolve free-text area mention to coordinates. Launch version: exact
   * match against a fixed table of known area names (see
   * db/seed/kenya-areas.ts, TODO). Later: fall back to a geocoding API
   * for anything not in the fixed list.
   */
  resolveArea(text: string): Promise<{ lat: number; lng: number; areaName: string } | null>;

  /**
   * Nearest N stations to a point. NOTE per vision.md open question:
   * this is straight-line distance for v1, not road distance — flag that
   * to the driver ("~2km away, actual route may differ") rather than
   * implying precision it doesn't have.
   */
  nearestStations(lat: number, lng: number, limit?: number): Promise<(Station & { distanceKm: number })[]>;
}
