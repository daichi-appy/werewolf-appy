"use client";

import { useGameStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DiscussionPhase() {
  const { setPhase, setCurrentPlayer } = useGameStore();

  const handleStartVoting = () => {
    setCurrentPlayer(0);
    setPhase("voting");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle>議論タイム</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-12">
            <p className="text-4xl mb-4">💬</p>
            <p className="text-xl font-medium mb-2">議論中です</p>
            <p className="text-slate-400">
              自由に議論してください。
              <br />
              準備ができたら投票に進みます。
            </p>
          </div>

          <Button
            size="lg"
            className="w-full min-h-14 text-lg"
            onClick={handleStartVoting}
          >
            投票へ進む
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
