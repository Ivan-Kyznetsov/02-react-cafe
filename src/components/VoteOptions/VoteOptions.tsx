import clsx from "clsx";
import type { VoteType } from "@/types/votes";
import styles from "./VoteOptions.module.css";

type VoteOptionsProps = {
  onVote: (type: VoteType) => void;
  onReset: () => void;
  canReset: boolean;
};

export function VoteOptions(props: VoteOptionsProps) {
  return (
    <div className={styles.container}>
      <button
        type="button"
        className={clsx(styles.button, styles.good)}
        onClick={() => props.onVote("good")}
      >
        Good
      </button>
      <button
        type="button"
        className={clsx(styles.button, styles.neutral)}
        onClick={() => props.onVote("neutral")}
      >
        Neutral
      </button>
      <button
        type="button"
        className={clsx(styles.button, styles.bad)}
        onClick={() => props.onVote("bad")}
      >
        Bad
      </button>
      {props.canReset && (
        <button
          type="button"
          className={clsx(styles.button, styles.reset)}
          onClick={props.onReset}
        >
          Reset
        </button>
      )}
    </div>
  );
}
