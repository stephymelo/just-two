import { useState, useEffect } from "react";
import { supabase } from "../config/supabase";
import type { UserProfile, UserId } from "../types";

function rowToProfile(row: Record<string, unknown>): UserProfile {
  return {
    id: row.id as UserId,
    displayName: row.display_name as string,
    avatarSetupComplete: row.avatar_setup_complete as boolean,
    avatar: {
      hat: (row.avatar_hat as string) ?? null,
      glasses: (row.avatar_glasses as string) ?? null,
      shirt: (row.avatar_shirt as string) ?? null,
      pants: (row.avatar_pants as string) ?? null,
    },
  };
}

export function useUserProfile(userId: UserId | null) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setProfile(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    // Initial fetch
    supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single()
      .then(({ data }) => {
        if (data) setProfile(rowToProfile(data));
        setLoading(false);
      });

    // Real-time subscription
    const channel = supabase
      .channel(`user-${userId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "users", filter: `id=eq.${userId}` },
        (payload) => {
          if (payload.new && typeof payload.new === "object" && "id" in payload.new) {
            setProfile(rowToProfile(payload.new as Record<string, unknown>));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  return { profile, loading };
}
