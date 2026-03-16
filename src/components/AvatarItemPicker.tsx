import styles from "./AvatarItemPicker.module.css";

interface Props {
  label: string;
  items: { id: string; color: string; name: string }[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}

export default function AvatarItemPicker({ label, items, selected, onSelect }: Props) {
  return (
    <div className={styles.picker}>
      <h3 className={styles.label}>{label}</h3>
      <div className={styles.items}>
        <button
          className={`${styles.item} ${selected === null ? styles.selected : ""}`}
          onClick={() => onSelect(null)}
        >
          <div className={styles.swatch} style={{ background: "#eee", border: "2px dashed #ccc" }}>
            <span className={styles.none}>X</span>
          </div>
          <span className={styles.name}>None</span>
        </button>
        {items.map((item) => (
          <button
            key={item.id}
            className={`${styles.item} ${selected === item.id ? styles.selected : ""}`}
            onClick={() => onSelect(item.id)}
          >
            <div className={styles.swatch} style={{ background: item.color }} />
            <span className={styles.name}>{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
