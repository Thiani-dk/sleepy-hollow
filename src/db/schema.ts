/**
 * Postgres + PostGIS (Supabase supports the PostGIS extension on the free
 * tier — enable it with `create extension postgis;` once). PostGIS gives
 * proper geography distance queries instead of hand-rolled lat/lng math.
 * TODO: `pnpm add drizzle-orm postgres` + `pnpm add -D drizzle-kit`
 */
import { pgTable, uuid, text, boolean, timestamp, real, pgEnum } from "drizzle-orm/pg-core";

export const stationSource = pgEnum("station_source", [
  "arc_ride",
  "google_places",
  "manual",
  "driver_report",
]);
export const stationType = pgEnum("station_type", ["battery_swap", "charging_point"]);

export const stations = pgTable("stations", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  type: stationType("type").notNull(),
  source: stationSource("source").notNull(),
  verified: boolean("verified").default(false).notNull(),

  // TODO: once drizzle-kit + postgis extension are wired up, replace
  // lat/lng with a proper `geography(Point, 4326)` column and index it
  // with GIST for fast nearest-neighbour (<->) queries. Plain columns
  // here so the schema is readable before that's set up.
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  area: text("area").notNull(),
  address: text("address"),

  photoUrl: text("photo_url"),
  operator: text("operator"),
  notes: text("notes"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const drivers = pgTable("drivers", {
  id: uuid("id").primaryKey().defaultRandom(),
  phone: text("phone").notNull().unique(),
  frequentAreas: text("frequent_areas").array(),
});
