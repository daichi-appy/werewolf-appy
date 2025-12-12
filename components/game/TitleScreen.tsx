"use client";

import { useGameStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function TitleScreen() {
  const { setPhase } = useGameStore();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-800 border-slate-700">
        <CardContent className="pt-12 pb-8 px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">🐺</h1>
          <h2 className="text-3xl font-bold mb-6">人狼ゲーム</h2>
          <p className="text-slate-400 mb-8">
            スマホ1台で遊ぶ人狼ゲーム
            <br />5〜10人で遊べます
          </p>
          <Button
            size="lg"
            className="w-full min-h-14 text-lg"
            onClick={() => setPhase("setup")}
          >
            ゲーム開始
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
