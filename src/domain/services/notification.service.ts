/**
 * Thin wrapper over the active ChannelAdapter for sending status updates
 * that aren't part of the active back-and-forth conversation (e.g. "your
 * chef has been confirmed", "sorry, this job's been filled"). Keeps that
 * messaging copy out of the flow/matching logic.
 */
import type { ChannelAdapter } from "../../channels/adapter.interface";
import type { Booking, Chef } from "../models";

export class NotificationService {
  constructor(private readonly adapter: ChannelAdapter) {}

  async notifyCustomerConfirmed(booking: Booking, chef: Chef): Promise<void> {
    // TODO: send confirmed chef's name, rate, and next steps
  }

  async notifyChefWonJob(booking: Booking, chef: Chef): Promise<void> {
    // TODO: send full address + customer contact, now that they've committed
  }

  async notifyChefStoodDown(chefPhone: string): Promise<void> {
    // TODO: "this one's been taken, thanks for being quick"
  }

  async notifyCustomerNoChefAvailable(booking: Booking): Promise<void> {
    // TODO: dispatch timed out, see jobs/dispatch-timeout.job.ts
  }
}
