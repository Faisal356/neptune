import React from 'react'
import styles from "./ChatLoader.module.css";

const ChatLoader = () => {
  return (
    <div className={styles.loading}><div className={styles.loader}></div></div>
  )
}

export default ChatLoader