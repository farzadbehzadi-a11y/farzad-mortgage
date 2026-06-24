const services = [
  {
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
    title: "New purchase",
    body: "Secure a pre-approval and shop for your first or next home with complete confidence.",
  },
  {
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
        <path d="M21 3v5h-5" />
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
        <path d="M8 16H3v5" />
      </svg>
    ),
    title: "Refinance",
    body: "Access your equity, consolidate higher-interest debt, or reduce your monthly payments.",
  },
  {
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="18" height="18" x="3" y="4" rx="2" />
        <path d="M3 10h18M8 2v4M16 2v4" />
        <path d="m9 16 2 2 4-4" />
      </svg>
    ),
    title: "Renewal",
    body: "Don't simply auto-renew. We review the entire market before your term expires.",
  },
  {
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="7.5" cy="15.5" r="5.5" />
        <path d="m21 2-9.6 9.6" />
        <path d="m15.5 7.5 3 3L22 7l-3-3" />
      </svg>
    ),
    title: "Pre-approval",
    body: "Understand your true budget and secure a rate hold before you begin your search.",
  },
  {
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <path d="M9 22v-4h6v4" />
        <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
      </svg>
    ),
    title: "Investment property",
    body: "Tailored financing strategies for rental and multi-unit acquisitions.",
  },
  {
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="14" x="2" y="7" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    title: "Self-employed",
    body: "Specialised lending solutions for business owners and self-employed professionals.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-h2"
      style={{ background: "#F4F7FA" }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(56px,8vw,80px) clamp(20px,5vw,48px)",
        }}
      >
        <div
          data-reveal
          style={{
            textAlign: "center",
            maxWidth: "60ch",
            margin: "0 auto 48px",
          }}
        >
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
            Mortgage solutions
          </div>
          <h2
            id="services-h2"
            style={{
              margin: "12px 0 16px",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(1.75rem,1.3rem + 1.9vw,2.5rem)",
              lineHeight: 1.1,
              color: "#003364",
            }}
          >
            One trusted broker for every stage
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: "1.125rem",
              lineHeight: 1.6,
              color: "#51637A",
              fontFamily: "var(--font-body)",
            }}
          >
            Whatever stage you have reached, you receive the same independent
            advice and full access to the entire lending market.
          </p>
        </div>

        <div
          data-reveal
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {services.map(({ icon, title, body }) => (
            <div
              key={title}
              className="service-card"
              style={{
                background: "#FFFFFF",
                border: "1px solid #DCE4ED",
                borderTop: "3px solid #C49A3F",
                borderRadius: 10,
                padding: 28,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 6,
                  background: "#E8F0F8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#003364",
                  marginBottom: 16,
                }}
              >
                {icon}
              </div>
              <h3
                style={{
                  margin: "0 0 8px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1.375rem",
                  lineHeight: 1.2,
                  color: "#003364",
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "1rem",
                  lineHeight: 1.55,
                  color: "#51637A",
                  fontFamily: "var(--font-body)",
                }}
              >
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
