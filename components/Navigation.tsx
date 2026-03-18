"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Dashboard" },
    { href: "/week/1", label: "Weeks" },
    { href: "/grammar", label: "Grammar" },
    { href: "/progress", label: "Progress" },
  ];

  return (
    <nav style={{
      background: "white",
      borderBottom: "1px solid #E2D9C8",
      padding: "0 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "60px",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <Link href="/" style={{ textDecoration: "none" }}>
        <span style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "20px",
          fontWeight: 700,
          color: "#1A1612",
          letterSpacing: "-0.02em",
        }}>
          Le Chemin <span style={{ color: "#1B4FD8" }}>🇫🇷</span>
        </span>
      </Link>

      <div style={{ display: "flex", gap: "4px" }}>
        {links.map((link) => {
          const isActive = link.href === "/"
            ? pathname === "/"
            : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              style={{
                color: isActive ? "#1A1612" : "#4A3F35",
                fontWeight: isActive ? 600 : 400,
                fontSize: "14px",
                padding: "6px 14px",
                borderRadius: "6px",
                background: isActive ? "#F5F0E8" : "transparent",
                textDecoration: "none",
                transition: "all 0.15s ease",
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      <div style={{ fontSize: "13px", color: "#4A3F35" }}>
        <span style={{ fontFamily: "DM Mono, monospace" }}>Goal: NCLC 7</span>
      </div>
    </nav>
  );
}
