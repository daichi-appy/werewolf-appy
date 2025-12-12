"use client";

import { useState } from "react";
import { useGameStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function MorningPhase() {
  const { gameState, setPhase } = useGameStore();
  const [showFortuneResult, setShowFortuneResult] = useState(false);

  const killedPlayer = gameState.players.find(
    (p) => p.id === gameState.lastKilledPlayer
  );

  const fortuneTarget = gameState.players.find(
    (p) => p.id === gameState.nightActions.fortuneTellerTarget
  );

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle>朝のターン</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-6 bg-slate-900 rounded-lg">
            {killedPlayer ? (
              <>
                <p className="text-lg mb-2">昨夜は</p>
                <p className="text-3xl font-bold text-red-400 mb-2">
                  プレイヤー{killedPlayer.id}
                </p>
                <p className="text-lg">が襲撃されました</p>
              </>
            ) : (
              <p className="text-lg">昨夜は誰も襲撃されませんでした</p>
            )}
          </div>

          {gameState.nightActions.fortuneTellerResult && fortuneTarget && (
            <Dialog open={showFortuneResult} onOpenChange={setShowFortuneResult}>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full">
                  🔮 占い結果を見る
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>占い結果</DialogTitle>
                  <DialogDescription>
                    占い師の方のみ確認してください
                  </DialogDescription>
                </DialogHeader>
                <div className="text-center py-6">
                  <p className="text-lg mb-2">
                    プレイヤー{fortuneTarget.id}は
                  </p>
                  <p
                    className={`text-3xl font-bold ${
                      gameState.nightActions.fortuneTellerResult === "人狼陣営"
                        ? "text-red-400"
                        : "text-blue-400"
                    }`}
                  >
                    {gameState.nightActions.fortuneTellerResult}
                  </p>
                  <p className="text-lg mt-2">でした</p>
                </div>
              </DialogContent>
            </Dialog>
          )}

          <Button
            size="lg"
            className="w-full min-h-14 text-lg"
            onClick={() => setPhase("discussion")}
          >
            昼の議論を始める
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
