import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useUserProfile } from "../hooks/useUserProfile";
import AvatarPreview from "../components/AvatarPreview";
import NavBar from "../components/NavBar";
import styles from "./HomePage.module.css";

export default function HomePage() {
  const { currentUserId, logout } = useAuth();
  const navigate = useNavigate();
  const { profile: stephProfile } = useUserProfile("steph");
  const { profile: maxProfile } = useUserProfile("max");

  const currentName =
    currentUserId === "steph"
      ? stephProfile?.displayName
      : maxProfile?.displayName;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.greeting}>Hey, {currentName ?? "..."}!</h1>
        <button className={styles.logoutBtn} onClick={logout}>
          Switch
        </button>
      </div>

      <div className={styles.avatars}>
        <div className={styles.avatarCard}>
          <AvatarPreview
            avatar={stephProfile?.avatar ?? { hat: null, glasses: null, shirt: null, pants: null }}
            size="medium"
          />
          <span className={`${styles.avatarName} ${currentUserId === "steph" ? styles.you : ""}`}>
            Steph
          </span>
        </div>
        <div className={styles.avatarCard}>
          <AvatarPreview
            avatar={maxProfile?.avatar ?? { hat: null, glasses: null, shirt: null, pants: null }}
            size="medium"
          />
          <span className={`${styles.avatarName} ${currentUserId === "max" ? styles.you : ""}`}>
            Max
          </span>
        </div>
      </div>

      <div className={styles.sections}>
        <button className={styles.sectionCard} onClick={() => navigate("/journal")}>
          <span className={styles.sectionIcon}>📓</span>
          <span className={styles.sectionLabel}>Journal</span>
        </button>
        <button className={styles.sectionCard} onClick={() => navigate("/postcards")}>
          <span className={styles.sectionIcon}>💌</span>
          <span className={styles.sectionLabel}>Postcards</span>
        </button>
        <button className={styles.sectionCard} onClick={() => navigate("/mail")}>
          <span className={styles.sectionIcon}>📬</span>
          <span className={styles.sectionLabel}>Mail</span>
        </button>
      </div>

      <NavBar />
    </div>
  );
}
