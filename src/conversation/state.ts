export interface ConversationState {
  userId: string;          // channel-native id, e.g. phone number
  flowId: string;          // "customer-booking" | "chef-dispatch"
  step: string;            // flow-specific step name
  /** Free-form scratch space for whatever the flow has collected so far */
  data: Record<string, unknown>;
  updatedAt: Date;
}

/**
 * TODO: Redis-backed store. Key: `m-pishi:convo:{userId}`. TTL it (say 48h)
 * so abandoned conversations don't live forever — a stalled booking flow
 * should just quietly expire, not need explicit cleanup.
 */
export interface ConversationStateStore {
  get(userId: string): Promise<ConversationState | null>;
  set(state: ConversationState): Promise<void>;
  clear(userId: string): Promise<void>;
}
