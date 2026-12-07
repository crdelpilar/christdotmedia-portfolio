"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Wordmark from "./Wordmark";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/works", label: "Works" },
  { href: "/case-study", label: "Case Study" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Every page starts on a dark header except Contact.
  const dark = pathname !== "/contact";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cls = [
    "nav",
    scrolled && "scrolled",
    dark && !scrolled && "on-dark",
    open && "menu-open",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <nav className={cls}>
        <Link href="/" className="nl">
          <Wordmark />
        </Link>
        <div className="nav-links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hsm">
              {l.label}
            </Link>
          ))}
          {/* Scrolls to the contact section at the bottom of the page */}
          <a href="#contact" className="ncta" onClick={() => setOpen(false)}>
            Get in touch
          </a>
          <button
            className={`burger${open ? " open" : ""}`}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
      {open && (
        <div className="mmenu">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
