import { useState } from "react";
import { supabase } from "../config/supabase";
import { useAuth } from "../context/AuthContext";
import { useUserProfile } from "../hooks/useUserProfile";
import styles from "./JournalEntryForm.module.css";

export default function JournalEntryForm() {
  const { currentUserId } = useAuth();
  const { profile } = useUserProfile(currentUserId);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!content.trim() || !currentUserId || !profile) return;
    setSubmitting(true);
    await supabase.from("journal_entries").insert({
      author_id: currentUserId,
      author_name: profile.displayName,
      content: content.trim(),
    });
    setContent("");
    setSubmitting(false);
  };

  return (
    <div className={styles.form}>
      <textarea
        className={styles.textarea}
        placeholder="Write something..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={3}
      />
      <button
        className={styles.postBtn}
        onClick={handleSubmit}
        disabled={!content.trim() || submitting}
      >
        {submitting ? "..." : "Post"}
      </button>
    </div>
  );
}
