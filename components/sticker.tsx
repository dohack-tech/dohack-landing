import styles from "./sticker.module.scss";

export default function Sticker() {
  return (
    <div className={styles.wrapper}>
      <span className={styles.sticker}>
        <span className={styles.front}>
          <span
            className={`${styles.content} text-xl text-black font-highlight bg-[#FF6058] text-center`}
          >
            do|hack|
          </span>
        </span>
        <span className={styles.back}></span>
      </span>
    </div>
  );
}
