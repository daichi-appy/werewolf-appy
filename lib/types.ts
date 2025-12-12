// 役職タイプ
export type Role = '村人' | '人狼' | '占い師';

// ゲームフェーズ
export type Phase =
  | 'title'
  | 'setup'
  | 'roleDistribution'
  | 'night'
  | 'morning'
  | 'discussion'
  | 'voting'
  | 'execution'
  | 'result';

// 陣営タイプ
export type Team = '村人陣営' | '人狼陣営';

// 勝利条件
export type WinCondition = '村人勝利' | '人狼勝利' | '継続';

// プレイヤー情報
export interface Player {
  id: number;
  role: Role;
  isAlive: boolean;
  team: Team;
}

// 夜のアクション
export interface NightActions {
  werewolfTarget: number | null;
  fortuneTellerTarget: number | null;
  fortuneTellerResult: Team | null;
}

// ゲーム状態
export interface GameState {
  phase: Phase;
  players: Player[];
  currentPlayerIndex: number; // 役職確認/投票で使用
  nightActions: NightActions;
  votes: Record<number, number>; // プレイヤーID → 投票先ID
  dayCount: number;
  lastKilledPlayer: number | null;
  winner: Team | null;
}
