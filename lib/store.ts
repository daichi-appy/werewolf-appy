import { create } from 'zustand';
import type { GameState, Phase, Team } from './types';
import {
  generateRolePreset,
  shuffleRoles,
  getTeamFromRole,
  checkWinCondition,
  countVotes,
} from './game-logic';

interface GameStore {
  gameState: GameState;

  // アクション
  initGame: (playerCount: number) => void;
  setPhase: (phase: Phase) => void;
  setCurrentPlayer: (index: number) => void;
  nextPlayer: () => void;
  setWerewolfTarget: (playerId: number) => void;
  setFortuneTellerTarget: (playerId: number) => void;
  calculateFortuneTellerResult: () => void;
  addVote: (voterId: number, targetId: number) => void;
  processNight: () => void;
  processVoting: () => number | null;
  checkAndSetWinner: () => boolean;
  resetGame: () => void;
}

const initialGameState: GameState = {
  phase: 'title',
  players: [],
  currentPlayerIndex: 0,
  nightActions: {
    werewolfTarget: null,
    fortuneTellerTarget: null,
    fortuneTellerResult: null,
  },
  votes: {},
  dayCount: 1,
  lastKilledPlayer: null,
  winner: null,
};

export const useGameStore = create<GameStore>((set, get) => ({
  gameState: initialGameState,

  // ゲーム初期化
  initGame: (playerCount: number) => {
    const roles = generateRolePreset(playerCount);
    const shuffledRoles = shuffleRoles(roles);

    const players = shuffledRoles.map((role, index) => ({
      id: index + 1,
      role,
      isAlive: true,
      team: getTeamFromRole(role),
    }));

    set({
      gameState: {
        ...initialGameState,
        players,
        phase: 'roleDistribution',
        dayCount: 1,
      },
    });
  },

  // フェーズ変更
  setPhase: (phase: Phase) => {
    set((state) => ({
      gameState: {
        ...state.gameState,
        phase,
      },
    }));
  },

  // 現在のプレイヤーインデックスを設定
  setCurrentPlayer: (index: number) => {
    set((state) => ({
      gameState: {
        ...state.gameState,
        currentPlayerIndex: index,
      },
    }));
  },

  // 次のプレイヤーへ
  nextPlayer: () => {
    set((state) => ({
      gameState: {
        ...state.gameState,
        currentPlayerIndex: state.gameState.currentPlayerIndex + 1,
      },
    }));
  },

  // 人狼の襲撃対象を設定
  setWerewolfTarget: (playerId: number) => {
    set((state) => ({
      gameState: {
        ...state.gameState,
        nightActions: {
          ...state.gameState.nightActions,
          werewolfTarget: playerId,
        },
      },
    }));
  },

  // 占い師の占い対象を設定
  setFortuneTellerTarget: (playerId: number) => {
    set((state) => ({
      gameState: {
        ...state.gameState,
        nightActions: {
          ...state.gameState.nightActions,
          fortuneTellerTarget: playerId,
        },
      },
    }));
  },

  // 占い結果を計算
  calculateFortuneTellerResult: () => {
    const { gameState } = get();
    const targetId = gameState.nightActions.fortuneTellerTarget;

    if (targetId === null) return;

    const targetPlayer = gameState.players.find((p) => p.id === targetId);
    if (!targetPlayer) return;

    set((state) => ({
      gameState: {
        ...state.gameState,
        nightActions: {
          ...state.gameState.nightActions,
          fortuneTellerResult: targetPlayer.team,
        },
      },
    }));
  },

  // 投票を追加
  addVote: (voterId: number, targetId: number) => {
    set((state) => ({
      gameState: {
        ...state.gameState,
        votes: {
          ...state.gameState.votes,
          [voterId]: targetId,
        },
      },
    }));
  },

  // 夜の処理
  processNight: () => {
    const { gameState } = get();
    const werewolfTarget = gameState.nightActions.werewolfTarget;

    if (werewolfTarget === null) return;

    // プレイヤーを襲撃
    const updatedPlayers = gameState.players.map((player) =>
      player.id === werewolfTarget ? { ...player, isAlive: false } : player
    );

    set({
      gameState: {
        ...gameState,
        players: updatedPlayers,
        lastKilledPlayer: werewolfTarget,
        phase: 'morning',
      },
    });
  },

  // 投票の処理
  processVoting: () => {
    const { gameState } = get();
    const executedPlayerId = countVotes(gameState.votes);

    if (!executedPlayerId) return null;

    // プレイヤーを処刑
    const updatedPlayers = gameState.players.map((player) =>
      player.id === executedPlayerId ? { ...player, isAlive: false } : player
    );

    set({
      gameState: {
        ...gameState,
        players: updatedPlayers,
        votes: {},
        currentPlayerIndex: 0,
      },
    });

    return executedPlayerId;
  },

  // 勝敗判定して結果を設定
  checkAndSetWinner: () => {
    const { gameState } = get();
    const result = checkWinCondition(gameState.players);

    if (result === '村人勝利') {
      set((state) => ({
        gameState: {
          ...state.gameState,
          winner: '村人陣営',
          phase: 'result',
        },
      }));
      return true;
    } else if (result === '人狼勝利') {
      set((state) => ({
        gameState: {
          ...state.gameState,
          winner: '人狼陣営',
          phase: 'result',
        },
      }));
      return true;
    }

    return false;
  },

  // ゲームリセット
  resetGame: () => {
    set({ gameState: initialGameState });
  },
}));
