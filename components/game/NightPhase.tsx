"use client";

import { useState } from "react";
import { useGameStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type NightSubPhase = "werewolf" | "fortuneTeller" | "complete";

export function NightPhase() {
  const {
    gameState,
    setWerewolfTarget,
    setFortuneTellerTarget,
    calculateFortuneTellerResult,
    processNight,
    checkAndSetWinner,
  } = useGameStore();

  const [subPhase, setSubPhase] = useState<NightSubPhase>("werewolf");
  const [selectedTarget, setSelectedTarget] = useState<number | null>(null);

  const alivePlayers = gameState.players.filter((p) => p.isAlive);

  const handleSelectTarget = (playerId: number) => {
    setSelectedTarget(playerId);
  };

  const handleConfirmWerewolf = () => {
    if (selectedTarget === null) return;
    setWerewolfTarget(selectedTarget);
    setSelectedTarget(null);
    setSubPhase("fortuneTeller");
  };

  const handleConfirmFortuneTeller = () => {
    if (selectedTarget === null) return;
    setFortuneTellerTarget(selectedTarget);
    calculateFortuneTellerResult();
    setSelectedTarget(null);
    setSubPhase("complete");
  };

  const handleCompleteNight = () => {
    processNight();
    checkAndSetWinner();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>夜のターン</CardTitle>
            <Badge variant="outline">
              {subPhase === "werewolf"
                ? "人狼フェーズ"
                : subPhase === "fortuneTeller"
                ? "占い師フェーズ"
                : "完了"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {subPhase === "werewolf" && (
            <>
              <div className="text-center py-4">
                <p className="text-lg font-medium mb-2">
                  🐺 人狼の方のみスマホを見てください
                </p>
                <p className="text-sm text-slate-400">
                  襲撃する対象を1人選んでください
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {alivePlayers.map((player) => (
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
                onClick={handleConfirmWerewolf}
              >
                決定
              </Button>
            </>
          )}

          {subPhase === "fortuneTeller" && (
            <>
              <div className="text-center py-4">
                <p className="text-lg font-medium mb-2">
                  🔮 占い師の方のみスマホを見てください
                </p>
                <p className="text-sm text-slate-400">
                  占う対象を1人選んでください
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {alivePlayers.map((player) => (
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
                onClick={handleConfirmFortuneTeller}
              >
                決定
              </Button>
            </>
          )}

          {subPhase === "complete" && (
            <>
              <div className="text-center py-8">
                <p className="text-lg font-medium mb-2">夜が明けます</p>
                <p className="text-sm text-slate-400">
                  朝のターンに進みます
                </p>
              </div>

              <Button
                size="lg"
                className="w-full min-h-14 text-lg"
                onClick={handleCompleteNight}
              >
                朝へ進む
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
