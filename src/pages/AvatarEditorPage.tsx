import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../config/supabase";
import { useAuth } from "../context/AuthContext";
import { useUserProfile } from "../hooks/useUserProfile";
import AvatarPreview from "../components/AvatarPreview";
import AvatarItemPicker from "../components/AvatarItemPicker";
import type { AvatarConfig } from "../types";
import styles from "./AvatarEditorPage.module.css";

const HAT_OPTIONS = [
  { id: "hat-1", color: "#e74c3c", name: "Red" },
  { id: "hat-2", color: "#3498db", name: "Blue" },
  { id: "hat-3", color: "#2ecc71", name: "Green" },
  { id: "hat-4", color: "#f39c12", name: "Gold" },
];

const GLASSES_OPTIONS = [
  { id: "glasses-1", color: "#2c3e50", name: "Black" },
  { id: "glasses-2", color: "#e74c3c", name: "Red" },
  { id: "glasses-3", color: "#9b59b6", name: "Purple" },
  { id: "glasses-4", color: "#1abc9c", name: "Teal" },
];

const SHIRT_OPTIONS = [
  { id: "shirt-1", color: "#3498db", name: "Blue" },
  { id: "shirt-2", color: "#e74c3c", name: "Red" },
  { id: "shirt-3", color: "#2ecc71", name: "Green" },
  { id: "shirt-4", color: "#f1c40f", name: "Yellow" },
];

const PANTS_OPTIONS = [
  { id: "pants-1", color: "#2c3e50", name: "Dark" },
  { id: "pants-2", color: "#8e44ad", name: "Purple" },
  { id: "pants-3", color: "#16a085", name: "Teal" },
  { id: "pants-4", color: "#d35400", name: "Rust" },
];

export default function AvatarEditorPage() {
  const { currentUserId } = useAuth();
  const { profile, loading } = useUserProfile(currentUserId);
  const navigate = useNavigate();

  const [avatar, setAvatar] = useState<AvatarConfig>({
    hat: null,
    glasses: null,
    shirt: null,
    pants: null,
  });
  const [initialized, setInitialized] = useState(false);

  // Load existing avatar config once
  if (profile && !initialized) {
    setAvatar(profile.avatar);
    setInitialized(true);
  }

  const update = (key: keyof AvatarConfig) => (value: string | null) => {
    setAvatar((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!currentUserId) return;
    await supabase
      .from("users")
      .update({
        avatar_hat: avatar.hat,
        avatar_glasses: avatar.glasses,
        avatar_shirt: avatar.shirt,
        avatar_pants: avatar.pants,
        avatar_setup_complete: true,
        updated_at: new Date().toISOString(),
      })
      .eq("id", currentUserId);
    navigate("/");
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Create Your Avatar</h1>

      <div className={styles.preview}>
        <AvatarPreview avatar={avatar} />
      </div>

      <div className={styles.pickers}>
        <AvatarItemPicker label="Hat" items={HAT_OPTIONS} selected={avatar.hat} onSelect={update("hat")} />
        <AvatarItemPicker label="Glasses" items={GLASSES_OPTIONS} selected={avatar.glasses} onSelect={update("glasses")} />
        <AvatarItemPicker label="Shirt" items={SHIRT_OPTIONS} selected={avatar.shirt} onSelect={update("shirt")} />
        <AvatarItemPicker label="Pants" items={PANTS_OPTIONS} selected={avatar.pants} onSelect={update("pants")} />
      </div>

      <button className={styles.saveButton} onClick={handleSave}>
        Save Avatar
      </button>
    </div>
  );
}
