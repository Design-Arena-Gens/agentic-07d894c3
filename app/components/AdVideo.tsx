"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./AdVideo.module.css";
import SceneWrapper from "./SceneWrapper";
import FamilyScene from "./scenes/FamilyScene";
import MoversScene from "./scenes/MoversScene";
import MapScene from "./scenes/MapScene";
import LogoScene from "./scenes/LogoScene";

const SCENE_DURATION_MS = 7000;
const SCENES = [
  { id: "family", label: "Families First", render: FamilyScene },
  { id: "movers", label: "Expert Crews", render: MoversScene },
  { id: "map", label: "All-India Service", render: MapScene },
  { id: "logo", label: "Kumar Promise", render: LogoScene },
] as const;

type Scene = (typeof SCENES)[number];

export default function AdVideo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const sceneStartRef = useRef<number>(0);
  const pausedProgressRef = useRef<number>(0);
  const rafRef = useRef<number>();

  const startTicker = useCallback(() => {
    const tick = () => {
      const elapsed = performance.now() - sceneStartRef.current;
      const ratio = Math.min(elapsed / SCENE_DURATION_MS, 1);
      setProgress(ratio);
      if (ratio >= 1) {
        setActiveIndex((index) => (index + 1) % SCENES.length);
        sceneStartRef.current = performance.now();
        pausedProgressRef.current = 0;
        setProgress(0);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      return;
    }
    sceneStartRef.current = performance.now() - pausedProgressRef.current * SCENE_DURATION_MS;
    startTicker();
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isPlaying, startTicker, activeIndex]);

  useEffect(() => {
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((playing) => {
      if (playing) {
        pausedProgressRef.current = progress;
      }
      return !playing;
    });
  }, [progress]);

  const handleRestart = useCallback(() => {
    setActiveIndex(0);
    sceneStartRef.current = performance.now();
    pausedProgressRef.current = 0;
    setProgress(0);
    setIsPlaying(true);
  }, []);

  const ActiveScene = useMemo<Scene>(() => SCENES[activeIndex], [activeIndex]);

  return (
    <section className={styles.wrapper}>
      <header className={styles.header}>
        <h1 className={styles.title}>Kumar Packers &amp; Movers | Cinematic Ad Reel</h1>
        <p className={styles.subtitle}>
          A warm, story-driven motion board crafted for all-India relocations. Optimized for
          Vercel deployments and ready for your marketing teams.
        </p>
      </header>
      <div className={styles.frame}>
        {SCENES.map((scene, index) => {
          const SceneComponent = scene.render;
          return (
            <SceneWrapper key={scene.id} active={index === activeIndex}>
              <SceneComponent />
            </SceneWrapper>
          );
        })}
      </div>
      <div className={styles.metaBar}>
        <span className={styles.sceneLabel}>{ActiveScene.label}</span>
        <div className={styles.progressTrack}>
          <div
            className={styles.progressIndicator}
            style={{ transform: `scaleX(${progress})` }}
            aria-hidden
          />
        </div>
        <div className={styles.controls}>
          <button onClick={handleTogglePlay} className={styles.controlButton}>
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button onClick={handleRestart} className={styles.controlButton}>
            Restart
          </button>
        </div>
      </div>
    </section>
  );
}
