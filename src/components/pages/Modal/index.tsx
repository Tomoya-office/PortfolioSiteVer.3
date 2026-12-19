"use client";

import Image from "next/image";
import styles from "./index.module.css";
import type { ClientWork } from "@/src/data/ClientWorks";
import ModalButton from "../../atoms/ModalButton";
import ModalInfoItem from "../../organisms/ModalInfoItem";
import ModalDetailItem from "../../organisms/ModalDetailItem";
import { useState } from "react";

type Props = {
  work: ClientWork;
  onClose: () => void;
};

export default function Modal({ work, onClose }: Props) {
  const [isClosing, setIsClosing] = useState(false);
  const handleClose = () => setIsClosing(true);
  const handleAnimationEnd = (event: React.AnimationEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (isClosing) onClose();
  };
  return (
    <div
      className={`${styles.ModalOverlay} ${isClosing ? styles.OverlayClosing : ""}`}
      onClick={handleClose}
    >
      <div
        className={`${styles.ModalPosition} ${isClosing ? styles.Closing : styles.Opening}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
        onAnimationEnd={handleAnimationEnd}
      >
        <ModalButton onClose={handleClose} />
        <ul className={styles.LeftDescriptionList}>
          <li className={styles.EachItem}>
            <Image
              src={work.image}
              alt={work.alt}
              width={work.width}
              height={work.height}
              className={styles.WebPortfolioPhoto}
            />
          </li>
          <ModalInfoItem title="使用言語" detail={work.languages.join(" / ")} />
          <ModalInfoItem title="DB" detail={work.database.join(" / ")} />
          <ModalInfoItem title="使用ツール" detail={work.tools.join(" / ")} />
          <ModalInfoItem title="役割" detail={work.role} />
        </ul>

        <ul className={styles.RightDescriptionList}>
          <ModalDetailItem title="アプリについて" details={work.description} />
          <ModalDetailItem title="担当業務" details={work.responsibilities} />
          <ModalDetailItem title="学び" details={work.learning} />
        </ul>
      </div>
    </div>
  );
}
