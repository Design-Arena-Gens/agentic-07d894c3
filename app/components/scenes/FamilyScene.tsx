import styles from "./FamilyScene.module.css";

export default function FamilyScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.backlight} />
      <div className={styles.grid}>
        <div className={styles.illustration}>
          <div className={styles.familySilhouette}>
            <div className={styles.parentLeft} />
            <div className={styles.parentRight} />
            <div className={styles.child} />
          </div>
          <div className={styles.boxStack}>
            <div className={styles.boxLarge} />
            <div className={styles.boxMedium} />
            <div className={styles.boxSmall} />
          </div>
        </div>
        <div className={styles.copy}>
          <h2>Relocation stress taking over the living room?</h2>
          <p>
            Meet the Kumars—boxes packed, worries piling up. We step in when your family
            needs calm, care, and a flawless move.
          </p>
        </div>
      </div>
    </div>
  );
}
