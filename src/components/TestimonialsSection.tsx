const StarIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="#C49A3F"
    stroke="#C49A3F"
    strokeWidth="1"
    aria-hidden="true"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
  </svg>
);

const testimonials = [
  {
    quote:
      "Farzad made our first purchase completely painless. He explained every step and secured a better rate than our own bank offered.",
    name: "Priya & Daniel",
    location: "First-time buyers, Burnaby BC",
  },
  {
    quote:
      "We were anxious about refinancing. Farzad laid out the numbers clearly and reduced our payments by nearly $300 a month. No pressure — simply honest, professional advice.",
    name: "Marcus L.",
    location: "Refinance, Calgary AB",
  },
  {
    quote:
      "Responsive, patient and genuinely on our side. He even followed up at renewal to re-shop our rate. I've recommended him to my entire family.",
    name: "Sophie T.",
    location: "Renewal, North Vancouver BC",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-h2"
      style={{ background: "#003364" }}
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
            maxWidth: "56ch",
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
              color: "#C49A3F",
            }}
          >
            Client stories
          </div>
          <h2
            id="reviews-h2"
            style={{
              margin: "12px 0 0",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(1.75rem,1.3rem + 1.9vw,2.5rem)",
              lineHeight: 1.1,
              color: "#FFFFFF",
            }}
          >
            Trusted by families across BC &amp; Alberta
          </h2>
        </div>

        <div
          data-reveal
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {testimonials.map(({ quote, name, location }) => (
            <figure
              key={name}
              style={{
                margin: 0,
                background: "#FFFFFF",
                borderRadius: 10,
                padding: 32,
                display: "flex",
                flexDirection: "column",
                gap: 16,
                boxShadow: "0 4px 14px rgba(0,51,100,0.10)",
              }}
            >
              <div
                style={{ display: "flex", gap: 2 }}
                aria-label="5 out of 5 stars"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <blockquote
                style={{
                  margin: 0,
                  flex: 1,
                  fontSize: "1rem",
                  lineHeight: 1.6,
                  color: "#14253A",
                  fontFamily: "var(--font-body)",
                }}
              >
                &ldquo;{quote}&rdquo;
              </blockquote>
              <figcaption>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "1rem",
                    lineHeight: 1.2,
                    color: "#003364",
                  }}
                >
                  {name}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    lineHeight: 1.2,
                    color: "#7A8AA0",
                    marginTop: 2,
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {location}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
