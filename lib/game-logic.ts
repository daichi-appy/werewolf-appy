import type { Role, Player, WinCondition, Team } from './types';

/**
 * プレイヤー数に応じた役職配分を生成
 * @param playerCount プレイヤー人数（5-10人）
 * @returns 役職の配列
 */
export function generateRolePreset(playerCount: number): Role[] {
  const roles: Role[] = [];

  // プレイヤー数に応じた役職配分
  const presets: Record<number, { 村人: number; 人狼: number; 占い師: number }> = {
    5: { 村人: 3, 人狼: 1, 占い師: 1 },
    6: { 村人: 3, 人狼: 2, 占い師: 1 },
    7: { 村人: 4, 人狼: 2, 占い師: 1 },
    8: { 村人: 5, 人狼: 2, 占い師: 1 },
    9: { 村人: 5, 人狼: 3, 占い師: 1 },
    10: { 村人: 6, 人狼: 3, 占い師: 1 },
  };

  const preset = presets[playerCount];
  if (!preset) {
    throw new Error('Invalid player count. Must be between 5 and 10.');
  }

  // 役職を配列に追加
  for (let i = 0; i < preset.村人; i++) {
    roles.push('村人');
  }
  for (let i = 0; i < preset.人狼; i++) {
    roles.push('人狼');
  }
  for (let i = 0; i < preset.占い師; i++) {
    roles.push('占い師');
  }

  return roles;
}

/**
 * 配列をシャッフルする（Fisher-Yates アルゴリズム）
 * @param array シャッフルする配列
 * @returns シャッフル済みの配列
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * 役職をシャッフルして配布
 * @param roles 役職の配列
 * @returns シャッフル済みの役職配列
 */
export function shuffleRoles(roles: Role[]): Role[] {
  return shuffleArray(roles);
}

/**
 * 役職から陣営を取得
 * @param role 役職
 * @returns 陣営
 */
export function getTeamFromRole(role: Role): Team {
  return role === '人狼' ? '人狼陣営' : '村人陣営';
}

/**
 * 勝敗判定
 * @param players プレイヤー配列
 * @returns 勝利条件
 */
export function checkWinCondition(players: Player[]): WinCondition {
  const alivePlayers = players.filter((p) => p.isAlive);
  const aliveWerewolves = alivePlayers.filter((p) => p.role === '人狼');
  const aliveVillagers = alivePlayers.filter((p) => p.team === '村人陣営');

  // 人狼が全滅 → 村人勝利
  if (aliveWerewolves.length === 0) {
    return '村人勝利';
  }

  // 人狼数 >= 市民陣営数 → 人狼勝利
  if (aliveWerewolves.length >= aliveVillagers.length) {
    return '人狼勝利';
  }

  // 継続
  return '継続';
}

/**
 * 投票を集計して処刑対象を決定
 * @param votes 投票マップ（投票者ID → 投票先ID）
 * @returns 処刑されるプレイヤーID
 */
export function countVotes(votes: Record<number, number>): number {
  // 投票先ごとの票数をカウント
  const voteCounts: Record<number, number> = {};

  Object.values(votes).forEach((targetId) => {
    voteCounts[targetId] = (voteCounts[targetId] || 0) + 1;
  });

  // 最多得票数を取得
  const maxVotes = Math.max(...Object.values(voteCounts));

  // 最多得票者をリストアップ
  const candidates = Object.entries(voteCounts)
    .filter(([, count]) => count === maxVotes)
    .map(([id]) => Number(id));

  // 同票の場合はランダムで1人選択
  const randomIndex = Math.floor(Math.random() * candidates.length);
  return candidates[randomIndex];
}
