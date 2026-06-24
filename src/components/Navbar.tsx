import Image from "next/image";

export default function Navbar() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid #DCE4ED",
      }}
    >
      <nav
        aria-label="Primary"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "12px clamp(20px,5vw,48px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <a
          href="#top"
          aria-label="Farzad Behzadi Mortgages — home"
          style={{ display: "inline-flex", alignItems: "center", flex: "none" }}
        >
          <Image
            src="/assets/fb-logo-horizontal-navy.png"
            alt="Farzad Behzadi Personal Mortgage Corporation"
            width={190}
            height={38}
            style={{ height: 38, width: "auto", display: "block" }}
            priority
          />
        </a>

        <div
          className="fb-navlinks"
          style={{ display: "flex", alignItems: "center", gap: 34 }}
        >
          {[
            { href: "#services", label: "Services" },
            { href: "#about", label: "Why Farzad" },
            { href: "#reviews", label: "Reviews" },
            { href: "#book", label: "Contact" },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="fb-navlink"
              style={{
                textDecoration: "none",
                color: "#14253A",
                fontSize: 15,
                fontWeight: 600,
                padding: "6px 2px",
                fontFamily: "var(--font-body)",
              }}
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#book"
          className="btn-primary"
          style={{
            flex: "none",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            height: 44,
            padding: "0 22px",
            background: "#003364",
            color: "#FFFFFF",
            fontSize: 15,
            fontWeight: 600,
            textDecoration: "none",
            borderRadius: 6,
            boxShadow: "0 1px 3px rgba(0,51,100,0.08)",
            fontFamily: "var(--font-body)",
          }}
        >
          Book a consultation
        </a>
      </nav>

      <style>{`
        @media (max-width: 720px) {
          .fb-navlinks { display: none !important; }
        }
      `}</style>
    </header>
  );
}
