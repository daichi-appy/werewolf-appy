"use client";

import { useGameStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RotateCcw } from "lucide-react";

const phaseLabels: Record<string, string> = {
  title: "タイトル",
  setup: "設定",
  roleDistribution: "役職配布",
  night: "夜",
  morning: "朝",
  discussion: "議論",
  voting: "投票",
  execution: "処刑",
  result: "結果",
};

export function GameHeader() {
  const { gameState, resetGame } = useGameStore();

  if (gameState.phase === "title") {
    return null;
  }

  return (
    <header className="bg-slate-800 border-b border-slate-700 px-4 py-3 mb-6">
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold">人狼ゲーム</h1>
          <Badge variant="secondary" className="text-sm">
            {phaseLabels[gameState.phase] || gameState.phase}
          </Badge>
          {gameState.phase !== "setup" &&
            gameState.phase !== "roleDistribution" &&
            gameState.phase !== "result" && (
              <Badge variant="outline" className="text-sm">
                {gameState.dayCount}日目
              </Badge>
            )}
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon">
              <RotateCcw className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>ゲームをリセット</DialogTitle>
              <DialogDescription>
                本当にゲームをリセットしますか？現在の進行状況は失われます。
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => {}}>
                キャンセル
              </Button>
              <Button variant="destructive" onClick={resetGame}>
                リセット
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
