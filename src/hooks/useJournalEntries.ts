import { useState, useEffect } from "react";
import { supabase } from "../config/supabase";
import type { JournalEntry, UserId } from "../types";

function rowToEntry(row: Record<string, unknown>): JournalEntry {
  return {
    id: row.id as string,
    authorId: row.author_id as UserId,
    authorName: row.author_name as string,
    content: row.content as string,
    createdAt: new Date(row.created_at as string),
    updatedAt: new Date(row.updated_at as string),
  };
}

export function useJournalEntries() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial fetch
    supabase
      .from("journal_entries")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) setEntries(data.map(rowToEntry));
        setLoading(false);
      });

    // Real-time subscription
    const channel = supabase
      .channel("journal")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "journal_entries" },
        (payload) => {
          const newEntry = rowToEntry(payload.new as Record<string, unknown>);
          setEntries((prev) => [newEntry, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return { entries, loading };
}
