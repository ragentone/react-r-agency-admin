/** Same shapes as the runtime (`shared/peer/turn/types.ts`). */
export type TurnCheckError = 'auth' | 'unreachable' | 'invalid' | 'refused';
export type TurnHint = 'no_stun' | 'no_turn' | 'static_password' | 'udp_only' | 'no_tls';

export interface ITurnServerState {
  url: string;
  scheme: 'stun' | 'stuns' | 'turn' | 'turns';
  host: string;
  port: number;
  transport: 'udp' | 'tcp';
  secure: boolean;
  ok: boolean;
  ms: number | null;
  error: TurnCheckError | null;
  code: number | null;
}

export interface ITurnCallStats {
  total: number;
  answered: number;
  seconds: number;
}

export interface ITurnStatus {
  checkedAt: string;
  servers: ITurnServerState[];
  hints: TurnHint[];
  hasPassword: boolean;
  calls: { today: ITurnCallStats; week: ITurnCallStats } | null;
}
