import styles from "./LogoScene.module.css";

export default function LogoScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.vignette} />
      <div className={styles.content}>
        <div className={styles.logoWrapper}>
          <div className={styles.logoMark}>
            <svg viewBox="0 0 200 200" className={styles.logoSvg} role="img" aria-labelledby="logoTitle">
              <title id="logoTitle">Kumar Packers & Movers monogram</title>
              <defs>
                <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
              </defs>
              <path
                d="M30 150 L30 50 Q30 30 50 30 L150 30"
                className={styles.pathStroke}
              />
              <path
                d="M170 50 L170 150 Q170 170 150 170 L50 170"
                className={styles.pathStroke}
              />
              <path
                d="M60 140 L110 100 L60 60"
                className={styles.pathStroke}
              />
              <path d="M90 140 L140 100 L90 60" className={styles.pathStroke} />
              <circle cx="100" cy="100" r="18" className={styles.centerOrb} />
            </svg>
          </div>
          <div className={styles.logoText}>
            <span className={styles.brand}>Kumar Packers & Movers</span>
            <span className={styles.tagline}>Seamless moves. Every mile. Every smile.</span>
          </div>
        </div>
        <div className={styles.callouts}>
          <div className={styles.phoneCard}>
            <span className={styles.phoneLabel}>Call</span>
            <span className={styles.phoneNumber}>9618 849 713</span>
          </div>
          <div className={styles.phoneCard}>
            <span className={styles.phoneLabel}>Call</span>
            <span className={styles.phoneNumber}>8498 868 686</span>
          </div>
        </div>
        <div className={styles.footerLine}>Book your premium move in 90 seconds. WhatsApp & video survey ready.</div>
      </div>
    </div>
  );
}
