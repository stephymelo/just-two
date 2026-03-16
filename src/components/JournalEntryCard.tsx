import type { JournalEntry, UserId } from "../types";
import styles from "./JournalEntryCard.module.css";

interface Props {
  entry: JournalEntry;
  currentUserId: UserId | null;
}

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
}

export default function JournalEntryCard({ entry, currentUserId }: Props) {
  const isMine = entry.authorId === currentUserId;

  return (
    <div className={`${styles.card} ${isMine ? styles.mine : styles.theirs}`}>
      <div className={styles.header}>
        <span className={styles.author}>{entry.authorName}</span>
        <span className={styles.time}>{timeAgo(entry.createdAt)}</span>
      </div>
      <p className={styles.content}>{entry.content}</p>
    </div>
  );
}
