import React from "react";
import styles from "../TablePlaceholder/TablePlaceholder.module.css";

function TablePlaceholder({ count, columnsPerPage }) {
  const cellWidth = `${69 / count }vw`;
  return (
    <section className={styles.placeholder}>
      <div className={styles.placeholderTable}>
      {Array.from({ length: count }).fill(count).map((index) => (
          <div key={Math.random()} className={styles.placeholderRow}>
              {Array.from({ length: columnsPerPage }).fill(columnsPerPage).map((indexNum) => (
              <div
              key={Math.random()}
                className={styles.placeholderCell}
                style={{ width: cellWidth }}
              ></div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default TablePlaceholder;
