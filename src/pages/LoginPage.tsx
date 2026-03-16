import { useNavigate } from "react-router-dom";
import { supabase } from "../config/supabase";
import { useAuth } from "../context/AuthContext";
import type { UserId } from "../types";
import styles from "./LoginPage.module.css";

const USERS: { id: UserId; displayName: string }[] = [
  { id: "steph", displayName: "Steph" },
  { id: "max", displayName: "Max" },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSelect = async (userId: UserId, displayName: string) => {
    // Upsert: create user if they don't exist, otherwise do nothing
    await supabase.from("users").upsert(
      { id: userId, display_name: displayName },
      { onConflict: "id", ignoreDuplicates: true }
    );

    login(userId);
    navigate("/");
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Just Two</h1>
      <p className={styles.subtitle}>Who's here?</p>
      <div className={styles.buttons}>
        {USERS.map((u) => (
          <button
            key={u.id}
            className={styles.userButton}
            onClick={() => handleSelect(u.id, u.displayName)}
          >
            <span className={styles.emoji}>{u.id === "steph" ? "💜" : "💙"}</span>
            <span className={styles.name}>{u.displayName}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
