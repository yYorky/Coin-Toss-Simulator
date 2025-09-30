
export enum GameState {
  SETUP = 'SETUP',
  IN_PROGRESS = 'IN_PROGRESS',
  FINISHED = 'FINISHED',
}

export type ParticipantStatus = 'active' | 'eliminated';

export interface Participant {
  id: number;
  status: ParticipantStatus;
}

export interface RoundStats {
  heads: number;
  tails: number;
}

export interface RoundHistoryEntry {
  participants: Participant[];
  stats: RoundStats;
}
