"use client";

import { useGameStore } from "@/lib/store";
import { GameHeader } from "@/components/game/GameHeader";
import { TitleScreen } from "@/components/game/TitleScreen";
import { SetupScreen } from "@/components/game/SetupScreen";
import { RoleDistribution } from "@/components/game/RoleDistribution";
import { NightPhase } from "@/components/game/NightPhase";
import { MorningPhase } from "@/components/game/MorningPhase";
import { DiscussionPhase } from "@/components/game/DiscussionPhase";
import { VotingPhase } from "@/components/game/VotingPhase";
import { ExecutionResult } from "@/components/game/ExecutionResult";
import { GameResult } from "@/components/game/GameResult";

export default function Home() {
  const { gameState } = useGameStore();

  const renderPhase = () => {
    switch (gameState.phase) {
      case "title":
        return <TitleScreen />;
      case "setup":
        return <SetupScreen />;
      case "roleDistribution":
        return <RoleDistribution />;
      case "night":
        return <NightPhase />;
      case "morning":
        return <MorningPhase />;
      case "discussion":
        return <DiscussionPhase />;
      case "voting":
        return <VotingPhase />;
      case "execution":
        return <ExecutionResult />;
      case "result":
        return <GameResult />;
      default:
        return <TitleScreen />;
    }
  };

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100">
      <GameHeader />
      <div className="p-4">{renderPhase()}</div>
    </main>
  );
}
