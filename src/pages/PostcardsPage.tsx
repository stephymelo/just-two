import NavBar from "../components/NavBar";
import styles from "./PlaceholderPage.module.css";

export default function PostcardsPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Postcards</h1>
      <p className={styles.subtitle}>Coming soon</p>
      <NavBar />
    </div>
  );
}
