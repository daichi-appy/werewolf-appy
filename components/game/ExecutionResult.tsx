"use client";

import { useEffect, useState } from "react";
import { useGameStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ExecutionResult() {
  const { gameState, processVoting, checkAndSetWinner, setPhase } =
    useGameStore();
  const [executedPlayerId, setExecutedPlayerId] = useState<number | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    const playerId = processVoting();
    setExecutedPlayerId(playerId);

    const gameEnded = checkAndSetWinner();
    setIsGameOver(gameEnded);
  }, []);

  const executedPlayer = gameState.players.find(
    (p) => p.id === executedPlayerId
  );

  const handleNextPhase = () => {
    if (isGameOver) {
      setPhase("result");
    } else {
      setPhase("night");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle>処刑結果</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-8 bg-slate-900 rounded-lg">
            {executedPlayer ? (
              <>
                <p className="text-lg mb-2">投票の結果</p>
                <p className="text-3xl font-bold text-red-400 mb-2">
                  プレイヤー{executedPlayer.id}
                </p>
                <p className="text-lg">が処刑されました</p>
              </>
            ) : (
              <p className="text-lg">処刑対象が決まりませんでした</p>
            )}
          </div>

          <Button
            size="lg"
            className="w-full min-h-14 text-lg"
            onClick={handleNextPhase}
          >
            {isGameOver ? "結果を見る" : "次の夜へ"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
