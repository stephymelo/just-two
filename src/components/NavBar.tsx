import { NavLink } from "react-router-dom";
import styles from "./NavBar.module.css";

export default function NavBar() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" end className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}>
        <span className={styles.icon}>🏠</span>
        <span className={styles.label}>Home</span>
      </NavLink>
      <NavLink to="/journal" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}>
        <span className={styles.icon}>📓</span>
        <span className={styles.label}>Journal</span>
      </NavLink>
      <NavLink to="/postcards" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}>
        <span className={styles.icon}>💌</span>
        <span className={styles.label}>Postcards</span>
      </NavLink>
      <NavLink to="/mail" className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}>
        <span className={styles.icon}>📬</span>
        <span className={styles.label}>Mail</span>
      </NavLink>
    </nav>
  );
}
