import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-h1"
      style={{ background: "#FFFFFF", borderBottom: "1px solid #DCE4ED" }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(48px,7vw,80px) clamp(20px,5vw,48px)",
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gap: 64,
          alignItems: "center",
        }}
        className="fb-hero-grid"
      >
        {/* Text column */}
        <div data-reveal>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 14,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#A87F2C",
            }}
          >
            Independent mortgage broker · BC &amp; Alberta
          </div>

          <h1
            id="hero-h1"
            style={{
              margin: "16px 0 20px",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(2.25rem,1.4rem + 3.6vw,3.5rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.01em",
              color: "#003364",
            }}
          >
            Mortgages,
            <br />
            made stress-free.
          </h1>

          <p
            style={{
              margin: "0 0 32px",
              maxWidth: "47ch",
              fontSize: "1.125rem",
              lineHeight: 1.6,
              color: "#51637A",
              fontFamily: "var(--font-body)",
            }}
          >
            Independent, expert mortgage advice with access to more than 50
            lenders across British Columbia and Alberta — so your family secures
            the right mortgage for your circumstances, not simply the advertised
            rate. Farzad guides you with clarity and prompt, personal service
            from first enquiry through to completion.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a
              href="#book"
              className="btn-primary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                height: 52,
                padding: "0 28px",
                background: "#003364",
                color: "#FFFFFF",
                fontSize: "1.0625rem",
                fontWeight: 600,
                textDecoration: "none",
                borderRadius: 6,
                boxShadow: "0 4px 14px rgba(0,51,100,0.10)",
                fontFamily: "var(--font-body)",
              }}
            >
              Book a free consultation
            </a>
            <a
              href="#services"
              className="btn-secondary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                height: 52,
                padding: "0 24px",
                background: "#FFFFFF",
                color: "#003364",
                fontSize: "1.0625rem",
                fontWeight: 600,
                textDecoration: "none",
                borderRadius: 6,
                border: "1px solid #C2CFDC",
                fontFamily: "var(--font-body)",
              }}
            >
              Explore our services
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Trust badges */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 24,
              marginTop: 40,
            }}
          >
            <div
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#A87F2C"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                <path d="M10 6h4M10 10h4M10 14h4M10 18h4" />
              </svg>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#14253A",
                  fontFamily: "var(--font-body)",
                }}
              >
                50+ lenders
              </span>
            </div>
            <div
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#A87F2C"
                stroke="#A87F2C"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
              </svg>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#14253A",
                  fontFamily: "var(--font-body)",
                }}
              >
                5.0 Google reviews
              </span>
            </div>
            <div
              style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#A87F2C"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#14253A",
                  fontFamily: "var(--font-body)",
                }}
              >
                Licensed in BC &amp; AB
              </span>
            </div>
          </div>
        </div>

        {/* Media column */}
        <div
          data-reveal
          className="fb-hero-media"
          style={{
            position: "relative",
            alignSelf: "stretch",
            minHeight: 440,
            transitionDelay: "140ms",
          }}
        >
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
            alt="Bright, calm living room of a new family home"
            fill
            sizes="(max-width: 880px) 100vw, 50vw"
            style={{
              objectFit: "cover",
              borderRadius: 16,
              boxShadow: "0 14px 36px rgba(0,51,100,0.13)",
            }}
            priority
          />
          {/* 24hr chip */}
          <div
            className="fb-hero-chip"
            style={{
              position: "absolute",
              left: -24,
              bottom: 32,
              background: "#FFFFFF",
              border: "1px solid #DCE4ED",
              borderRadius: 10,
              boxShadow: "0 14px 36px rgba(0,51,100,0.13)",
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 6,
                background: "#F7F1E1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#A87F2C",
                flex: "none",
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1.375rem",
                  lineHeight: 1,
                  color: "#003364",
                }}
              >
                24 hrs
              </div>
              <div
                style={{
                  fontSize: 14,
                  lineHeight: 1.2,
                  color: "#51637A",
                  marginTop: 2,
                  fontFamily: "var(--font-body)",
                }}
              >
                typical reply time
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .fb-hero-grid {
          grid-template-columns: 1.05fr 0.95fr;
        }
        @media (max-width: 880px) {
          .fb-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .fb-hero-media {
            order: -1;
            min-height: 320px !important;
          }
        }
        @media (max-width: 600px) {
          .fb-hero-chip {
            left: 16px !important;
            right: auto;
          }
        }
      `}</style>
    </section>
  );
}
