import styles from "./MapScene.module.css";

export default function MapScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.glow} />
      <div className={styles.grid}>
        <div className={styles.copy}>
          <h2>Nationwide routes powered by real-time tracking.</h2>
          <p>
            From Srinagar to Kanyakumari, our GPS-enabled convoy navigates every major
            corridor to deliver on-time moves anywhere in India.
          </p>
        </div>
        <div className={styles.mapCard}>
          <svg className={styles.map} viewBox="0 0 500 600" role="img" aria-labelledby="mapTitle mapDesc">
            <title id="mapTitle">Pan-India logistics coverage</title>
            <desc id="mapDesc">Stylized India map with animated trucks moving across major routes.</desc>
            <defs>
              <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0.9" />
              </linearGradient>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
              <path
                id="grandRoute"
                d="M120 120 L180 160 L210 240 L250 300 L230 360 L280 420 L320 470 L360 520 L410 500"
              />
              <path
                id="coastalRoute"
                d="M140 220 C200 210 260 250 320 300 C360 340 380 400 360 460"
              />
            </defs>
            <path
              d="M120 70 L180 130 L210 210 L250 310 L220 380 L240 440 L220 500 L240 540 L200 570 L120 520 L90 430 L110 360 L80 300 L110 230 L90 180 L110 140 Z"
              fill="url(#mapGradient)"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <g className={styles.routes}>
              <use href="#grandRoute" />
              <use href="#coastalRoute" />
            </g>
            <g className={styles.truckMarker}>
              <g>
                <rect x="-16" y="-10" width="32" height="20" rx="5" ry="5" />
                <rect x="-34" y="-10" width="22" height="20" rx="4" ry="4" />
                <circle cx="-20" cy="10" r="6" />
                <circle cx="12" cy="10" r="6" />
              </g>
              <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
                <mpath href="#grandRoute" />
              </animateMotion>
            </g>
            <g className={styles.truckMarker}>
              <g>
                <rect x="-14" y="-9" width="28" height="18" rx="4" ry="4" />
                <rect x="-30" y="-9" width="20" height="18" rx="4" ry="4" />
                <circle cx="-18" cy="9" r="5" />
                <circle cx="10" cy="9" r="5" />
              </g>
              <animateMotion dur="7s" repeatCount="indefinite" rotate="auto" begin="-3s">
                <mpath href="#coastalRoute" />
              </animateMotion>
            </g>
          </svg>
          <div className={styles.caption}>Live-updated convoy coverage | 400+ cities served</div>
        </div>
      </div>
    </div>
  );
}
