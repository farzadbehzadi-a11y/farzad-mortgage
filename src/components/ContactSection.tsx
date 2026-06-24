"use client";

import { useState } from "react";

const contactItems = [
  {
    href: "tel:+16043635353",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: "Call or text",
    value: "604.363.5353",
  },
  {
    href: "mailto:farzad@behzadilending.ca",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    label: "Email",
    value: "farzad@behzadilending.ca",
  },
];

const infoItems = [
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: "Serving",
    value: "Greater Vancouver, BC & Alberta",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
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
    ),
    label: "Hours",
    value: "Mon–Fri 9–6 · Sat by appointment",
  },
];

function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: 44,
        height: 44,
        borderRadius: 6,
        background: "#E8F0F8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#003364",
        flex: "none",
      }}
    >
      {children}
    </div>
  );
}

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setSubmitted(true);
  }

  return (
    <section
      id="book"
      aria-labelledby="book-h2"
      style={{ background: "#F4F7FA" }}
    >
      <div
        className="fb-contact-grid"
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "clamp(56px,8vw,80px) clamp(20px,5vw,48px)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "start",
        }}
      >
        {/* Left: contact info */}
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
            Book a consultation
          </div>
          <h2
            id="book-h2"
            style={{
              margin: "12px 0 20px",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(1.75rem,1.3rem + 1.9vw,2.5rem)",
              lineHeight: 1.1,
              color: "#003364",
            }}
          >
            Let&apos;s find the right mortgage for you
          </h2>
          <p
            style={{
              margin: "0 0 28px",
              fontSize: "1.125rem",
              lineHeight: 1.65,
              color: "#51637A",
              fontFamily: "var(--font-body)",
            }}
          >
            Share a few details about your goals and Farzad will respond
            personally — typically within one business day. Your consultation is
            complimentary and carries no obligation.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {contactItems.map(({ href, icon, label, value }) => (
              <a
                key={href}
                href={href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  textDecoration: "none",
                }}
              >
                <IconBox>{icon}</IconBox>
                <div>
                  <div
                    style={{
                      fontSize: 14,
                      lineHeight: 1.2,
                      color: "#7A8AA0",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {label}
                  </div>
                  <div
                    style={{
                      fontSize: "1.125rem",
                      fontWeight: 600,
                      lineHeight: 1.2,
                      color: "#003364",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {value}
                  </div>
                </div>
              </a>
            ))}
            {infoItems.map(({ icon, label, value }) => (
              <div
                key={label}
                style={{ display: "flex", alignItems: "center", gap: 16 }}
              >
                <IconBox>{icon}</IconBox>
                <div>
                  <div
                    style={{
                      fontSize: 14,
                      lineHeight: 1.2,
                      color: "#7A8AA0",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {label}
                  </div>
                  <div
                    style={{
                      fontSize: "1.125rem",
                      fontWeight: 600,
                      lineHeight: 1.2,
                      color: "#003364",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form card */}
        <div
          data-reveal
          style={{
            background: "#FFFFFF",
            border: "1px solid #DCE4ED",
            borderRadius: 16,
            boxShadow: "0 14px 36px rgba(0,51,100,0.13)",
            padding: "clamp(24px,4vw,36px)",
            transitionDelay: "120ms",
          }}
        >
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 18 }}
            >
              {[
                {
                  id: "fb-name",
                  name: "name",
                  type: "text",
                  label: "Full name",
                  placeholder: "Your name",
                  autoComplete: "name",
                  optional: false,
                },
                {
                  id: "fb-email",
                  name: "email",
                  type: "email",
                  label: "Email",
                  placeholder: "you@email.com",
                  autoComplete: "email",
                  optional: false,
                },
                {
                  id: "fb-phone",
                  name: "phone",
                  type: "tel",
                  label: "Phone",
                  placeholder: "(604) 000-0000",
                  autoComplete: "tel",
                  optional: true,
                },
              ].map(
                ({
                  id,
                  name,
                  type,
                  label,
                  placeholder,
                  autoComplete,
                  optional,
                }) => (
                  <div
                    key={id}
                    style={{ display: "flex", flexDirection: "column", gap: 7 }}
                  >
                    <label
                      htmlFor={id}
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#14253A",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {label}{" "}
                      {optional && (
                        <span
                          style={{ color: "#7A8AA0", fontWeight: 400 }}
                        >
                          (optional)
                        </span>
                      )}
                    </label>
                    <input
                      id={id}
                      name={name}
                      type={type}
                      required={!optional}
                      autoComplete={autoComplete}
                      placeholder={placeholder}
                      className="form-input"
                      style={{
                        height: 44,
                        padding: "0 14px",
                        fontFamily: "var(--font-body)",
                        fontSize: "1rem",
                        color: "#14253A",
                        background: "#FFFFFF",
                        border: "1px solid #DCE4ED",
                        borderRadius: 4,
                      }}
                    />
                  </div>
                )
              )}

              <div
                style={{ display: "flex", flexDirection: "column", gap: 7 }}
              >
                <label
                  htmlFor="fb-message"
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#14253A",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  How can Farzad help?
                </label>
                <textarea
                  id="fb-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your goals — buying, refinancing, renewing…"
                  className="form-input"
                  style={{
                    padding: "12px 14px",
                    fontFamily: "var(--font-body)",
                    fontSize: "1rem",
                    lineHeight: 1.5,
                    color: "#14253A",
                    background: "#FFFFFF",
                    border: "1px solid #DCE4ED",
                    borderRadius: 4,
                    resize: "vertical",
                  }}
                />
              </div>

              <label
                htmlFor="fb-consent"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  fontSize: 14,
                  lineHeight: 1.45,
                  color: "#51637A",
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                }}
              >
                <input
                  id="fb-consent"
                  name="consent"
                  type="checkbox"
                  required
                  style={{
                    width: 18,
                    height: 18,
                    marginTop: 2,
                    accentColor: "#003364",
                    flex: "none",
                  }}
                />
                <span>
                  I consent to being contacted regarding my enquiry. Your
                  details remain private and are never shared or sold.
                </span>
              </label>

              <button
                type="submit"
                className="btn-primary"
                style={{
                  height: 52,
                  marginTop: 4,
                  border: "none",
                  cursor: "pointer",
                  background: "#003364",
                  color: "#FFFFFF",
                  fontFamily: "var(--font-body)",
                  fontSize: "1.0625rem",
                  fontWeight: 600,
                  borderRadius: 6,
                  boxShadow: "0 4px 14px rgba(0,51,100,0.10)",
                }}
              >
                Book a free consultation
              </button>

              <p
                style={{
                  margin: 0,
                  textAlign: "center",
                  fontSize: 13,
                  color: "#7A8AA0",
                  fontFamily: "var(--font-body)",
                }}
              >
                No obligation. Typical reply within one business day.
              </p>
            </form>
          ) : (
            <div style={{ textAlign: "center", padding: "24px 8px" }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  background: "#E3F3EA",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F7A4D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                  <path d="m9 11 3 3L22 4" />
                </svg>
              </div>
              <h3
                style={{
                  margin: "0 0 10px",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1.75rem",
                  lineHeight: 1.1,
                  color: "#003364",
                }}
              >
                Thank you — your request has been received
              </h3>
              <p
                style={{
                  margin: "0 0 24px",
                  fontSize: "1.0625rem",
                  lineHeight: 1.6,
                  color: "#51637A",
                  fontFamily: "var(--font-body)",
                }}
              >
                Farzad will be in touch within one business day. In the
                meantime, please feel free to call or text{" "}
                <strong style={{ color: "#003364" }}>604.363.5353</strong>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-secondary"
                style={{
                  height: 44,
                  padding: "0 22px",
                  cursor: "pointer",
                  background: "#FFFFFF",
                  color: "#003364",
                  fontFamily: "var(--font-body)",
                  fontSize: 15,
                  fontWeight: 600,
                  border: "1px solid #C2CFDC",
                  borderRadius: 6,
                }}
              >
                Send another message
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .fb-contact-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
}
