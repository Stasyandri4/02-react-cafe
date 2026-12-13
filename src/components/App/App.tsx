import styles from "./App.module.css";
import { useState } from "react";
import { CafeInfo } from "@/components/CafeInfo/CafeInfo";
import { VoteOptions } from "@/components/VoteOptions/VoteOptions";
import type { Votes, VoteType } from "@/types/votes";
import { VoteStats } from "@/components/VoteStats/VoteStats";
import { Notification } from "@/components/Notification/Notification";

export function App() {
  const [votes, setVotes] = useState<Votes>({
    good: 0,
    neutral: 0,
    bad: 0,
  });

  const addVotes = (type: VoteType): void => {
    setVotes({ ...votes, [type]: votes[type] + 1 });
  };
  const resetVotes = (): void => {
    setVotes({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  };

  const totalVotes = votes.good + votes.neutral + votes.bad;

  const positiveRate = totalVotes
    ? Math.round((votes.good / totalVotes) * 100)
    : 0;

  return (
    <div className={styles.app}>
      <CafeInfo />
      <VoteOptions
        onVote={(name) => {
          addVotes(name);
        }}
        onReset={resetVotes}
        canReset={Boolean(!totalVotes)}
      />
      {totalVotes > 0 ? (
        <VoteStats
          votes={votes}
          totalVotes={totalVotes}
          positiveRate={positiveRate}
        />
      ) : (
        <Notification />
      )}
    </div>
  );
}
