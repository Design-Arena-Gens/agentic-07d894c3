import styles from "./MoversScene.module.css";

export default function MoversScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.sunburst} />
      <div className={styles.content}>
        <div className={styles.truckTrack}>
          <div className={styles.truckShadow} />
          <div className={styles.truck}>
            <div className={styles.cabin}>
              <div className={styles.window} />
              <div className={styles.badge}>KP</div>
            </div>
            <div className={styles.container}>
              <div className={styles.boxRow} />
              <div className={styles.boxRow} />
            </div>
            <div className={styles.wheels}>
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
        <div className={styles.copy}>
          <h2>Expert crews, pristine uniforms, zero compromise.</h2>
          <p>
            Our professionally-trained movers in signature blue gear handle every item with
            precision before it rolls into our high-capacity fleet.
          </p>
        </div>
      </div>
    </div>
  );
}
