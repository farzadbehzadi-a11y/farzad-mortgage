import Image from "next/image";

export default function Footer() {
  return (
    <footer style={{ background: "#00203F", color: "#C9DAEB" }}>
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "64px clamp(20px,5vw,48px) 32px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 48,
          }}
        >
          {/* Brand */}
          <div>
            <Image
              src="/assets/fb-logo-horizontal-white.png"
              alt="Farzad Behzadi Personal Mortgage Corporation"
              width={190}
              height={38}
              style={{ height: 38, width: "auto", marginBottom: 16, display: "block" }}
            />
            <p
              style={{
                margin: 0,
                maxWidth: "38ch",
                fontSize: "1rem",
                lineHeight: 1.6,
                color: "#C9DAEB",
                fontFamily: "var(--font-body)",
              }}
            >
              Independent mortgage advice for families across British Columbia
              and Alberta. Trusted guidance, every step of the way.
            </p>
          </div>

          {/* Explore */}
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#FFFFFF",
                marginBottom: 12,
                fontFamily: "var(--font-body)",
              }}
            >
              Explore
            </div>
            {[
              { href: "#services", label: "Services" },
              { href: "#about", label: "Why Farzad" },
              { href: "#reviews", label: "Reviews" },
              { href: "#book", label: "Book a consultation" },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="footer-link"
                style={{
                  display: "block",
                  textDecoration: "none",
                  color: "#C9DAEB",
                  fontSize: "1rem",
                  padding: "8px 0",
                  fontFamily: "var(--font-body)",
                }}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#FFFFFF",
                marginBottom: 12,
                fontFamily: "var(--font-body)",
              }}
            >
              Get in touch
            </div>
            <a
              href="tel:+16043635353"
              className="footer-link"
              style={{
                display: "block",
                textDecoration: "none",
                color: "#C9DAEB",
                fontSize: "1rem",
                padding: "8px 0",
                fontFamily: "var(--font-body)",
              }}
            >
              604.363.5353
            </a>
            <a
              href="mailto:farzad@behzadilending.ca"
              className="footer-link"
              style={{
                display: "block",
                textDecoration: "none",
                color: "#C9DAEB",
                fontSize: "1rem",
                padding: "8px 0",
                fontFamily: "var(--font-body)",
              }}
            >
              farzad@behzadilending.ca
            </a>
            <span
              style={{
                display: "block",
                color: "#C9DAEB",
                fontSize: "1rem",
                padding: "8px 0",
                fontFamily: "var(--font-body)",
              }}
            >
              Greater Vancouver, BC &amp; Alberta
            </span>
          </div>

          {/* Social */}
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#FFFFFF",
                marginBottom: 12,
                fontFamily: "var(--font-body)",
              }}
            >
              Follow
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              {[
                {
                  label: "Instagram",
                  icon: (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <path d="M17.5 6.5h.01" />
                    </svg>
                  ),
                },
                {
                  label: "LinkedIn",
                  icon: (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                },
                {
                  label: "Facebook",
                  icon: (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  ),
                },
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="social-link"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 6,
                    border: "1px solid rgba(255,255,255,0.18)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#C9DAEB",
                    textDecoration: "none",
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.12)",
            marginTop: 48,
            paddingTop: 24,
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 13,
              lineHeight: 1.5,
              color: "#95B3D4",
              maxWidth: "72ch",
              fontFamily: "var(--font-body)",
            }}
          >
            © 2026 Farzad Behzadi Personal Mortgage Corporation. All rights
            reserved. Mortgage services provided by a licensed mortgage broker
            in British Columbia and Alberta. Rates subject to change. O.A.C.
          </span>
          <span
            style={{
              fontSize: 13,
              lineHeight: 1.5,
              color: "#95B3D4",
              fontFamily: "var(--font-body)",
            }}
          >
            Brand by BRIXWORK Real Estate Marketing Inc.
          </span>
        </div>
      </div>
    </footer>
  );
}
