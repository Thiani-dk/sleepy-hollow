/**
 * The main (and probably only, at launch) flow. Handles both entry points
 * from vision.md: "I'm around X" and "I'm heading to X, don't know it".
 *
 * Rough step sequence (all TODO):
 *   greeting
 *     -> ask_area                 ("where are you now, or where are you headed?")
 *     -> resolve_area              (GeoService.resolveArea; if it fails to
 *                                    match, ask the driver to rephrase/pick
 *                                    from a short list of nearby known areas)
 *     -> show_nearest_stations     (GeoService.nearestStations, formatted as
 *                                    a simple numbered list: name, type,
 *                                    approx distance, verified badge)
 *     -> offer_another_lookup      (loop back to ask_area, or end)
 *
 * Also handles the driver-report path inline: if the driver's message
 * looks like "there's a station near X not listed" rather than a location
 * query, branch to a short capture (name/area/rough location) and save it
 * as a Station with source: "driver_report", verified: false for later
 * human review — see StationRepository (TODO) rather than the ingestion
 * scripts, since this happens live during conversation, not in a batch job.
 */
import type { Flow } from "../engine";
import type { ConversationState } from "../state";
import type { InboundMessage } from "../../channels/adapter.interface";

export const driverLocateFlow: Flow = {
  id: "driver-locate",

  async handle(state: ConversationState, msg: InboundMessage) {
    throw new Error("not implemented — see step sequence in file header");
  },
};
