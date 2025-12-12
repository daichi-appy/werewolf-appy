"use client";

import { useGameStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const roleEmoji: Record<string, string> = {
  村人: "👨",
  人狼: "🐺",
  占い師: "🔮",
};

const roleColor: Record<string, string> = {
  村人: "bg-blue-900/30 border-blue-700",
  人狼: "bg-red-900/30 border-red-700",
  占い師: "bg-purple-900/30 border-purple-700",
};

export function GameResult() {
  const { gameState, resetGame } = useGameStore();

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle>ゲーム終了</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-8">
            <p className="text-5xl mb-4">
              {gameState.winner === "村人陣営" ? "🎉" : "🐺"}
            </p>
            <p className="text-3xl font-bold mb-2">
              {gameState.winner}の勝利！
            </p>
            <Badge variant="outline" className="mt-2">
              {gameState.dayCount}日目で終了
            </Badge>
          </div>

          <Separator className="bg-slate-700" />

          <div>
            <h3 className="text-lg font-semibold mb-4">プレイヤー一覧</h3>
            <div className="space-y-2">
              {gameState.players.map((player) => (
                <div
                  key={player.id}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    roleColor[player.role]
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{roleEmoji[player.role]}</span>
                    <div>
                      <p className="font-medium">プレイヤー{player.id}</p>
                      <p className="text-sm text-slate-400">{player.role}</p>
                    </div>
                  </div>
                  {!player.isAlive && (
                    <Badge variant="secondary" className="bg-slate-700">
                      死亡
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </div>

          <Button
            size="lg"
            className="w-full min-h-14 text-lg"
            onClick={resetGame}
          >
            もう一度遊ぶ
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
