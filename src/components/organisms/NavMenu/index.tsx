import styles from "./index.module.css";
import NavMenuItem from "../../atoms/NavMenuItem";
import { useEffect, useId, useRef, useState } from "react";
import clsx from "clsx";

export type NavMenuData = {
  label: string;
  href: string;
};

type Props = {
  menus: NavMenuData[];
};

export default function NavMenu({ menus }: Props) {
  const navRef = useRef<HTMLElement>(null);
  const menuId = useId();
  const [isCollapsed, setIsCollapsed] = useState(false); // header通り過ぎたかチェック
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    const header = nav?.closest("header");
    if (!nav || !header) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const passed = !entry.isIntersecting;
        setIsCollapsed(passed);
        if (!passed) setIsOpen(false);
      },
      { rootMargin: `-${nav.offsetHeight}px 0px 0px 0px` },
    );
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const items = menus.map((menu, index) => (
    <NavMenuItem
      key={`${menu.href}-${index}`}
      label={menu.label}
      href={menu.href}
    />
  ));

  return (
    <nav
      ref={navRef}
      className={clsx(
        styles.Navigation,
        isCollapsed && styles.Collapsed,
        isOpen && styles.Open,
      )}
    >
      <div className={styles.Collapsible}>
        <div className={styles.Clip}>
          <ul className={styles.UnorderedList}>{items}</ul>
        </div>
      </div>

      {/* ハンバーガー(畳んだ時) */}
      <button
        type="button"
        className={styles.Hamburger}
        aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className={styles.Bar} />
        <span className={styles.Bar} />
        <span className={styles.Bar} />
      </button>
      <div
        id={menuId}
        className={styles.Dropdown}
        onClick={() => setIsOpen(false)}
      >
        <ul className={styles.DropdownList}>{items}</ul>
      </div>
    </nav>
  );
}
