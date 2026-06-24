import Image from "next/image";

const checkmarks = [
  "Independent, unbiased advice",
  "Access to 50+ lenders",
  "Plain-language guidance",
  "Responsive evenings & weekends",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-h2"
      style={{ background: "#FFFFFF" }}
    >
      <div
        className="fb-about-grid"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(56px,8vw,80px) clamp(20px,5vw,48px)",
          display: "grid",
          gridTemplateColumns: "0.85fr 1.15fr",
          gap: 64,
          alignItems: "center",
        }}
      >
        {/* Photo column */}
        <div
          data-reveal
          className="fb-about-media"
          style={{ position: "relative" }}
        >
          <div
            style={{
              aspectRatio: "4 / 5",
              borderRadius: 16,
              overflow: "hidden",
              background: "#003364",
              boxShadow: "0 14px 36px rgba(0,51,100,0.13)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              padding: 24,
              textAlign: "center",
            }}
          >
            <Image
              src="/assets/fb-icon-white.png"
              alt=""
              width={92}
              height={92}
              style={{ width: 92, height: 92, opacity: 0.95 }}
            />
            <span
              style={{
                fontSize: 14,
                lineHeight: 1.4,
                color: "#C9DAEB",
                maxWidth: "22ch",
                fontFamily: "var(--font-body)",
              }}
            >
              Add Farzad&apos;s professional headshot here
            </span>
          </div>

          {/* Stats chip */}
          <div
            className="fb-about-stat"
            style={{
              position: "absolute",
              right: -20,
              bottom: 28,
              background: "#FFFFFF",
              border: "1px solid #DCE4ED",
              borderRadius: 10,
              boxShadow: "0 14px 36px rgba(0,51,100,0.13)",
              padding: "16px 20px",
              display: "flex",
              gap: 24,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1.75rem",
                  lineHeight: 1,
                  color: "#A87F2C",
                }}
              >
                12+
              </div>
              <div
                style={{
                  fontSize: 14,
                  lineHeight: 1.2,
                  color: "#51637A",
                  marginTop: 4,
                  fontFamily: "var(--font-body)",
                }}
              >
                years experience
              </div>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1.75rem",
                  lineHeight: 1,
                  color: "#A87F2C",
                }}
              >
                $500M+
              </div>
              <div
                style={{
                  fontSize: 14,
                  lineHeight: 1.2,
                  color: "#51637A",
                  marginTop: 4,
                  fontFamily: "var(--font-body)",
                }}
              >
                funded
              </div>
            </div>
          </div>
        </div>

        {/* Text column */}
        <div data-reveal style={{ transitionDelay: "120ms" }}>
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
            Why work with Farzad
          </div>
          <h2
            id="about-h2"
            style={{
              margin: "12px 0 20px",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(1.75rem,1.3rem + 1.9vw,2.5rem)",
              lineHeight: 1.1,
              color: "#003364",
            }}
          >
            A broker who treats your file like family
          </h2>
          <p
            style={{
              margin: "0 0 16px",
              fontSize: "1.125rem",
              lineHeight: 1.65,
              color: "#51637A",
              fontFamily: "var(--font-body)",
            }}
          >
            Farzad Behzadi founded his practice on a straightforward principle:
            a mortgage should ease stress, not create it. As an independent
            broker, he works on your behalf — never the bank&apos;s — comparing
            offers from more than 50 lenders to secure the right fit for your
            circumstances.
          </p>
          <p
            style={{
              margin: "0 0 24px",
              fontSize: "1rem",
              lineHeight: 1.65,
              color: "#51637A",
              fontFamily: "var(--font-body)",
            }}
          >
            From first-time buyers to seasoned investors, families across
            British Columbia and Alberta rely on Farzad to explain every option
            in clear language, respond promptly, and remain a trusted advisor
            well beyond completion.
          </p>

          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}
          >
            {checkmarks.map((item) => (
              <li
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: "1rem",
                  fontWeight: 600,
                  color: "#14253A",
                  fontFamily: "var(--font-body)",
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F7A4D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .fb-about-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .fb-about-media {
            max-width: 420px;
          }
        }
        @media (max-width: 600px) {
          .fb-about-stat {
            right: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
