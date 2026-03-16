import type { AvatarConfig } from "../types";
import styles from "./AvatarPreview.module.css";

interface Props {
  avatar: AvatarConfig;
  size?: "small" | "medium" | "large";
}

const ITEM_COLORS: Record<string, string> = {
  "hat-1": "#e74c3c",
  "hat-2": "#3498db",
  "hat-3": "#2ecc71",
  "hat-4": "#f39c12",
  "glasses-1": "#2c3e50",
  "glasses-2": "#e74c3c",
  "glasses-3": "#9b59b6",
  "glasses-4": "#1abc9c",
  "shirt-1": "#3498db",
  "shirt-2": "#e74c3c",
  "shirt-3": "#2ecc71",
  "shirt-4": "#f1c40f",
  "pants-1": "#2c3e50",
  "pants-2": "#8e44ad",
  "pants-3": "#16a085",
  "pants-4": "#d35400",
};

export default function AvatarPreview({ avatar, size = "large" }: Props) {
  const s = size === "large" ? 180 : size === "medium" ? 90 : 48;
  const scale = s / 180;

  return (
    <div className={styles.avatar} style={{ width: s, height: s }}>
      {/* Body base */}
      <div
        className={styles.body}
        style={{
          width: 60 * scale,
          height: 80 * scale,
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          background: "#ddd",
          borderRadius: `${12 * scale}px ${12 * scale}px 0 0`,
        }}
      />

      {/* Head */}
      <div
        className={styles.head}
        style={{
          width: 56 * scale,
          height: 56 * scale,
          bottom: 70 * scale,
          left: "50%",
          transform: "translateX(-50%)",
          background: "#f5cba7",
          borderRadius: "50%",
        }}
      />

      {/* Pants */}
      {avatar.pants && (
        <div
          className={styles.item}
          style={{
            width: 60 * scale,
            height: 40 * scale,
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            background: ITEM_COLORS[avatar.pants] ?? "#666",
            borderRadius: `0 0 ${8 * scale}px ${8 * scale}px`,
          }}
        />
      )}

      {/* Shirt */}
      {avatar.shirt && (
        <div
          className={styles.item}
          style={{
            width: 64 * scale,
            height: 44 * scale,
            bottom: 36 * scale,
            left: "50%",
            transform: "translateX(-50%)",
            background: ITEM_COLORS[avatar.shirt] ?? "#666",
            borderRadius: `${10 * scale}px ${10 * scale}px ${4 * scale}px ${4 * scale}px`,
          }}
        />
      )}

      {/* Glasses */}
      {avatar.glasses && (
        <div
          className={styles.item}
          style={{
            width: 40 * scale,
            height: 14 * scale,
            bottom: 92 * scale,
            left: "50%",
            transform: "translateX(-50%)",
            background: ITEM_COLORS[avatar.glasses] ?? "#333",
            borderRadius: `${7 * scale}px`,
            opacity: 0.85,
          }}
        />
      )}

      {/* Hat */}
      {avatar.hat && (
        <div
          className={styles.item}
          style={{
            width: 62 * scale,
            height: 22 * scale,
            bottom: 110 * scale,
            left: "50%",
            transform: "translateX(-50%)",
            background: ITEM_COLORS[avatar.hat] ?? "#666",
            borderRadius: `${10 * scale}px ${10 * scale}px ${4 * scale}px ${4 * scale}px`,
          }}
        />
      )}
    </div>
  );
}
