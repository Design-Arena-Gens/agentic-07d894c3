import clsx from "clsx";
import styles from "./AdVideo.module.css";
import { ReactNode } from "react";

export default function SceneWrapper({
  active,
  children,
}: {
  active: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={clsx(styles.scene, active ? styles.sceneActive : styles.sceneInactive)}
      aria-hidden={!active}
    >
      {children}
    </div>
  );
}
