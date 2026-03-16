import { useAuth } from "../context/AuthContext";
import { useJournalEntries } from "../hooks/useJournalEntries";
import JournalEntryForm from "../components/JournalEntryForm";
import JournalEntryCard from "../components/JournalEntryCard";
import NavBar from "../components/NavBar";
import styles from "./JournalPage.module.css";

export default function JournalPage() {
  const { currentUserId } = useAuth();
  const { entries, loading } = useJournalEntries();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Our Journal</h1>

      <JournalEntryForm />

      {loading ? (
        <p className={styles.status}>Loading...</p>
      ) : entries.length === 0 ? (
        <p className={styles.status}>No entries yet. Write the first one!</p>
      ) : (
        <div className={styles.entries}>
          {entries.map((entry) => (
            <JournalEntryCard key={entry.id} entry={entry} currentUserId={currentUserId} />
          ))}
        </div>
      )}

      <NavBar />
    </div>
  );
}
