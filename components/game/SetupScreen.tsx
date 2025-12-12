"use client";

import { useState } from "react";
import { useGameStore } from "@/lib/store";
import { generateRolePreset } from "@/lib/game-logic";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function SetupScreen() {
  const [playerCount, setPlayerCount] = useState(5);
  const { initGame } = useGameStore();

  const roles = generateRolePreset(playerCount);
  const roleCount = {
    村人: roles.filter((r) => r === "村人").length,
    人狼: roles.filter((r) => r === "人狼").length,
    占い師: roles.filter((r) => r === "占い師").length,
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle>ゲーム設定</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-3">
              プレイヤー人数
            </label>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setPlayerCount((c) => Math.max(5, c - 1))}
                disabled={playerCount <= 5}
              >
                -
              </Button>
              <div className="flex-1 text-center">
                <span className="text-4xl font-bold">{playerCount}</span>
                <span className="text-slate-400 ml-2">人</span>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setPlayerCount((c) => Math.min(10, c + 1))}
                disabled={playerCount >= 10}
              >
                +
              </Button>
            </div>
          </div>

          <Separator className="bg-slate-700" />

          <div>
            <h3 className="text-sm font-medium mb-3">役職構成（おすすめ）</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-slate-700 rounded-lg">
                <div className="text-2xl font-bold text-blue-400">
                  {roleCount.村人}
                </div>
                <div className="text-sm text-slate-400 mt-1">村人</div>
              </div>
              <div className="text-center p-3 bg-slate-700 rounded-lg">
                <div className="text-2xl font-bold text-red-400">
                  {roleCount.人狼}
                </div>
                <div className="text-sm text-slate-400 mt-1">人狼</div>
              </div>
              <div className="text-center p-3 bg-slate-700 rounded-lg">
                <div className="text-2xl font-bold text-purple-400">
                  {roleCount.占い師}
                </div>
                <div className="text-sm text-slate-400 mt-1">占い師</div>
              </div>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full min-h-14 text-lg"
            onClick={() => initGame(playerCount)}
          >
            役職配布を始める
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
