export interface ConversationState {
  userId: string;
  flowId: string;
  step: string;
  data: Record<string, unknown>;
  updatedAt: Date;
}

/** TODO: Redis-backed, same pattern as mpishi — key `chaji:convo:{userId}` */
export interface ConversationStateStore {
  get(userId: string): Promise<ConversationState | null>;
  set(state: ConversationState): Promise<void>;
  clear(userId: string): Promise<void>;
}
