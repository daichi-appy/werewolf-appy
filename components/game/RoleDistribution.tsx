"use client";

import { useState } from "react";
import { useGameStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

const roleEmoji: Record<string, string> = {
  村人: "👨",
  人狼: "🐺",
  占い師: "🔮",
};

const roleColor: Record<string, string> = {
  村人: "text-blue-400",
  人狼: "text-red-400",
  占い師: "text-purple-400",
};

export function RoleDistribution() {
  const { gameState, nextPlayer, setPhase } = useGameStore();
  const [showRole, setShowRole] = useState(false);

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const isLastPlayer = gameState.currentPlayerIndex >= gameState.players.length - 1;

  const handleShowRole = () => {
    setShowRole(true);
  };

  const handleNextPlayer = () => {
    setShowRole(false);
    if (isLastPlayer) {
      setPhase("night");
    } else {
      nextPlayer();
    }
  };

  if (!currentPlayer) {
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-slate-800 border-slate-700">
        <CardContent className="pt-12 pb-8 px-6 text-center space-y-6">
          <div>
            <Badge variant="outline" className="mb-4 text-lg px-4 py-1">
              {gameState.currentPlayerIndex + 1} / {gameState.players.length}
            </Badge>
            <h2 className="text-2xl font-bold mb-2">
              プレイヤー{currentPlayer.id}に
              <br />
              スマホを渡してください
            </h2>
            <p className="text-slate-400 text-sm">
              他の人に見られないように注意してください
            </p>
          </div>

          {!showRole ? (
            <Button
              size="lg"
              className="w-full min-h-14 text-lg"
              onClick={handleShowRole}
            >
              役職を見る
            </Button>
          ) : (
            <>
              <div className="py-8">
                <div className="text-6xl mb-4">{roleEmoji[currentPlayer.role]}</div>
                <div className={`text-3xl font-bold ${roleColor[currentPlayer.role]}`}>
                  {currentPlayer.role}
                </div>
              </div>

              <Button
                size="lg"
                variant="secondary"
                className="w-full min-h-14 text-lg"
                onClick={handleNextPlayer}
              >
                {isLastPlayer ? "ゲーム開始" : "次のプレイヤーへ"}
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
