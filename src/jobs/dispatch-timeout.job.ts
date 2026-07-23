/**
 * When a booking gets dispatched to candidate chefs, schedule a delayed
 * job (BullMQ, backed by Upstash Redis) N minutes out. If the booking is
 * still "dispatched" (not "confirmed") when it fires, nobody accepted in
 * time -> mark it "expired" and let NotificationService tell the customer.
 *
 * TODO: `pnpm add bullmq`
 */
export const DISPATCH_TIMEOUT_MINUTES = 20;

export async function scheduleDispatchTimeout(bookingId: string): Promise<void> {
  // TODO: queue.add("dispatch-timeout", { bookingId }, { delay: DISPATCH_TIMEOUT_MINUTES * 60_000 })
  throw new Error("not implemented");
}

export async function handleDispatchTimeout(bookingId: string): Promise<void> {
  // TODO: check booking.status, if still "dispatched" -> "expired" + notify
  throw new Error("not implemented");
}
