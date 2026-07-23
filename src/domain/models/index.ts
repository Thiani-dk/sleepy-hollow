/**
 * Domain types. Kept separate from the Drizzle schema (db/schema.ts) on
 * purpose — these are what business logic reasons about, the DB schema is
 * a storage detail. They'll look similar at first; that's fine.
 */

export type BookingStatus =
  | "collecting_details"  // customer still in conversation
  | "pending_dispatch"    // details complete, about to notify chefs
  | "dispatched"          // chefs have been pinged, awaiting first accept
  | "confirmed"           // a chef accepted
  | "expired"             // no chef accepted in time
  | "cancelled";

export interface Booking {
  id: string;
  customerId: string;
  status: BookingStatus;

  eventDate: Date;
  location: {
    area: string;          // free-text neighbourhood/area, from chat
    address?: string;      // full address, only needed once confirmed
    lat?: number;
    lng?: number;
  };
  guestCount: number;
  cuisinePreferences: string[];
  budgetCeilingKes: number;

  confirmedChefId?: string;
  agreedPriceKes?: number;
  platformFeeKes: 200; // flat, per vision.md

  createdAt: Date;
  updatedAt: Date;
}

export type ChefStatus = "applied" | "vetted" | "suspended";

export interface Chef {
  id: string;
  displayName: string;
  phone: string;             // WhatsApp-reachable number
  status: ChefStatus;
  cuisines: string[];
  serviceAreas: string[];    // areas/neighbourhoods this chef covers
  ratePerHeadKes?: number;   // starting point, see pricing.service.ts
  vettedAt?: Date;
  vettedBy?: string;         // team member id/name
}

export interface Customer {
  id: string;
  phone: string;
  displayName?: string;
  createdAt: Date;
}

/** A single "we pinged this chef about this booking" record */
export type DispatchStatus = "sent" | "accepted" | "declined" | "superseded";

export interface JobDispatch {
  id: string;
  bookingId: string;
  chefId: string;
  status: DispatchStatus;
  sentAt: Date;
  respondedAt?: Date;
}
