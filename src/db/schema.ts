/**
 * Drizzle ORM schema, targeting Postgres (Supabase free tier is the
 * suggested host — generous free allowance, no card needed to start).
 * TODO: `pnpm add drizzle-orm postgres` + `pnpm add -D drizzle-kit`
 */
import { pgTable, uuid, text, integer, timestamp, real, pgEnum } from "drizzle-orm/pg-core";

export const bookingStatus = pgEnum("booking_status", [
  "collecting_details",
  "pending_dispatch",
  "dispatched",
  "confirmed",
  "expired",
  "cancelled",
]);

export const chefStatus = pgEnum("chef_status", ["applied", "vetted", "suspended"]);
export const dispatchStatus = pgEnum("dispatch_status", ["sent", "accepted", "declined", "superseded"]);

export const customers = pgTable("customers", {
  id: uuid("id").primaryKey().defaultRandom(),
  phone: text("phone").notNull().unique(),
  displayName: text("display_name"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const chefs = pgTable("chefs", {
  id: uuid("id").primaryKey().defaultRandom(),
  displayName: text("display_name").notNull(),
  phone: text("phone").notNull().unique(),
  status: chefStatus("status").default("applied").notNull(),
  cuisines: text("cuisines").array(),
  serviceAreas: text("service_areas").array(),
  ratePerHeadKes: integer("rate_per_head_kes"),
  vettedAt: timestamp("vetted_at"),
  vettedBy: text("vetted_by"),
});

export const bookings = pgTable("bookings", {
  id: uuid("id").primaryKey().defaultRandom(),
  customerId: uuid("customer_id").notNull().references(() => customers.id),
  status: bookingStatus("status").default("collecting_details").notNull(),

  eventDate: timestamp("event_date"),
  area: text("area"),
  address: text("address"),
  lat: real("lat"),
  lng: real("lng"),
  guestCount: integer("guest_count"),
  cuisinePreferences: text("cuisine_preferences").array(),
  budgetCeilingKes: integer("budget_ceiling_kes"),

  confirmedChefId: uuid("confirmed_chef_id").references(() => chefs.id),
  agreedPriceKes: integer("agreed_price_kes"),
  platformFeeKes: integer("platform_fee_kes").default(200).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const jobDispatches = pgTable("job_dispatches", {
  id: uuid("id").primaryKey().defaultRandom(),
  bookingId: uuid("booking_id").notNull().references(() => bookings.id),
  chefId: uuid("chef_id").notNull().references(() => chefs.id),
  status: dispatchStatus("status").default("sent").notNull(),
  sentAt: timestamp("sent_at").defaultNow().notNull(),
  respondedAt: timestamp("responded_at"),
});

/**
 * IMPORTANT: the accept-race needs a partial unique index (or an
 * application-level transaction with SELECT ... FOR UPDATE on the booking
 * row) to guarantee only one dispatch per booking ever reaches "accepted".
 * TODO once drizzle-kit migrations are set up:
 *   CREATE UNIQUE INDEX one_accepted_dispatch_per_booking
 *   ON job_dispatches (booking_id) WHERE status = 'accepted';
 */
