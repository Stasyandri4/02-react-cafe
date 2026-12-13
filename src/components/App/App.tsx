import styles from "./App.module.css";
import { useState } from "react";
import { CafeInfo } from "@/components/CafeInfo/CafeInfo";
import { VoteOptions } from "@/components/VoteOptions/VoteOptions";
// import type { VoteOptionsProps } from "@/components/VoteOptions/VoteOptions";
import type { Votes, VoteType } from "@/types/votes";
import { VoteStats } from "@/components/VoteStats/VoteStats";

export function App() {
  const votes: Votes = {
    good: 0,
    neutral: 0,
    bad: 0,
  };

  const [currentVote, setCurrentVote] = useState(votes);

  const addVotes = (type: VoteType): void => {
    setCurrentVote({ ...votes, [type]: currentVote[type] + 1 });
  };
  const resetVotes = (): void => {
    setCurrentVote({ ...votes });
  };

  return (
    <div className={styles.app}>
      <CafeInfo />
      <VoteOptions
        onVote={(event) => {
          addVotes(event);
        }}
        onReset={resetVotes}
        canReset={true}
      />
      <VoteStats />
    </div>
  );
}
