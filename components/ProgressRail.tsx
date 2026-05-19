"use client";

import { useProgress } from "./ProgressContext";
import styles from "./ProgressRail.module.css";

type RailItem = {
  id: string;
  label: string;
};

type ProgressRailProps = {
  items: RailItem[];
};

export function ProgressRail({ items }: ProgressRailProps) {
  const { activeId } = useProgress();

  return (
    <nav aria-label="Section progress" className={styles.rail}>
      <div aria-hidden className={styles.hairline}>
        {items.map((item, idx) => {
          const top = `${(idx / (items.length - 1)) * 100}%`;
          const isActive = item.id === activeId;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={`Go to section ${item.label}`}
              className={`${styles.tick} ${isActive ? styles.tickActive : ""}`}
              style={{ top }}
            />
          );
        })}
      </div>

      <ul aria-hidden className={styles.labels}>
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li
              key={item.id}
              className={`${styles.label} ${isActive ? styles.labelActive : ""}`}
            >
              {item.label}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
