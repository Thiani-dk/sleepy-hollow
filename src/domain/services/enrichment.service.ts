/**
 * Bootstraps station candidates from Google's Places API ("New") —
 * Nearby Search / Text Search filtered to the
 * `electric_vehicle_charging_station` place type. See vision.md for why
 * these come in as source: "google_places", verified: false rather than
 * being trusted outright.
 *
 * TODO: `pnpm add @googlemaps/places` or plain fetch against
 * https://places.googleapis.com/v1/places:searchNearby
 * Needs a billing-enabled Google Cloud project + API key — there's a free
 * monthly credit, but this is the one piece of the stack that isn't
 * fully free, worth flagging given the cost-saving goal.
 */
import type { Station } from "../models";

export interface EnrichmentService {
  /** Pull EV charging candidates within a radius of a point, for bootstrap coverage */
  fetchNearbyCandidates(lat: number, lng: number, radiusMeters: number): Promise<Partial<Station>[]>;

  /**
   * Run across a grid of points covering a whole region (e.g. all of
   * Nairobi, or all of Kenya) to get broad coverage in one batch job,
   * rather than calling this per-driver-request.
   */
  bootstrapRegion(gridPoints: { lat: number; lng: number }[]): Promise<Partial<Station>[]>;
}
