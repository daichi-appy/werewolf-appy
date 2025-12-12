"use client";

import { useState } from "react";
import { useGameStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function VotingPhase() {
  const { gameState, addVote, nextPlayer, setPhase } = useGameStore();
  const [selectedTarget, setSelectedTarget] = useState<number | null>(null);

  const alivePlayers = gameState.players.filter((p) => p.isAlive);
  const currentVoter = alivePlayers[gameState.currentPlayerIndex];
  const isLastVoter = gameState.currentPlayerIndex >= alivePlayers.length - 1;

  const votableTargets = alivePlayers.filter((p) => p.id !== currentVoter?.id);

  const handleSelectTarget = (playerId: number) => {
    setSelectedTarget(playerId);
  };

  const handleConfirmVote = () => {
    if (selectedTarget === null || !currentVoter) return;

    addVote(currentVoter.id, selectedTarget);
    setSelectedTarget(null);

    if (isLastVoter) {
      setPhase("execution");
    } else {
      nextPlayer();
    }
  };

  if (!currentVoter) {
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>投票タイム</CardTitle>
            <Badge variant="outline">
              {gameState.currentPlayerIndex + 1} / {alivePlayers.length}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-4 bg-slate-900 rounded-lg">
            <p className="text-lg font-medium">
              現在: プレイヤー{currentVoter.id}の投票です
            </p>
            <p className="text-sm text-slate-400 mt-1">
              処刑したい相手を1人選んでください
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {votableTargets.map((player) => (
              <Button
                key={player.id}
                variant={selectedTarget === player.id ? "default" : "outline"}
                className="min-h-12"
                onClick={() => handleSelectTarget(player.id)}
              >
                プレイヤー{player.id}
              </Button>
            ))}
          </div>

          <Button
            size="lg"
            className="w-full min-h-14 text-lg"
            disabled={selectedTarget === null}
            onClick={handleConfirmVote}
          >
            {isLastVoter ? "集計" : "次のプレイヤーへ"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
