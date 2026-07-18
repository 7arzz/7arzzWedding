import { useState } from "react";
import { BOOKING_DATA } from "../data";

const { STEPS, WHATSAPP_NUMBER } = BOOKING_DATA;

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    venue: "",
    city: "",
    guests: "Intimate (Under 50)",
    budget: "$50k - $100k",
    service: "Silver (Collection I)",
    style: "",
    agreed: false,
  });

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  const handleInput = (key) => (e) =>
    setForm((f) => ({
      ...f,
      [key]: e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));

  const handleNext = () => {
    if (step < 4) {
      setStep((s) => s + 1);
    } else {
      // Construct WhatsApp message
      const phoneNumber = WHATSAPP_NUMBER;
      const text = `Hello 7arzz Wedding! I'd like to book a consultation.\n\n*Reservation Summary:*\n- Name: ${form.name}\n- Email: ${form.email}\n- Phone: ${form.phone}\n- Date: ${form.date}\n- Time: ${form.time}\n- Venue: ${form.venue}\n- City: ${form.city}\n- Guest Count: ${form.guests}\n- Budget: ${form.budget}\n- Service: ${form.service}\n- Style: ${form.style}`;
      
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank');
      
      setSubmitted(true);
    }
  };

  return (
    <main
      style={{
        paddingTop: "128px",
        paddingBottom: "var(--spacing-section-gap)",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "0 var(--spacing-margin-mobile)",
        }}
      >
        {/* Stepper */}
        <div style={{ marginBottom: "64px" }}>
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* Track */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: 0,
                width: "100%",
                height: "1px",
                background: "rgba(208,197,175,0.3)",
                transform: "translateY(-50%)",
                zIndex: 0,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: 0,
                width: `${progress}%`,
                height: "1px",
                background: "var(--color-primary)",
                transform: "translateY(-50%)",
                zIndex: 0,
                transition: "width 0.5s ease",
              }}
            />

            {STEPS.map(({ id, icon, label }) => {
              const done = id < step,
                active = id === step;
              return (
                <div
                  key={id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background:
                        done || active
                          ? "var(--color-primary)"
                          : "var(--color-surface)",
                      border:
                        done || active
                          ? "1px solid var(--color-primary)"
                          : "1px solid var(--color-outline-variant)",
                      color: done || active ? "white" : "var(--color-outline)",
                      boxShadow: active
                        ? "0 4px 16px rgba(115,92,0,0.25)"
                        : "none",
                      transition: "all 0.5s",
                    }}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: "18px" }}
                    >
                      {done ? "check" : icon}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-label)",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.15em",
                      color:
                        done || active
                          ? "var(--color-primary)"
                          : "var(--color-secondary)",
                      textTransform: "uppercase",
                    }}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Card */}
        <div
          className="glass-card luxury-shadow"
          style={{
            padding: "64px",
            borderRadius: "8px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {!submitted ? (
            <form onSubmit={(e) => e.preventDefault()}>
              {/* Step 1 */}
              {step === 1 && (
                <div>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "36px",
                      fontWeight: 500,
                      color: "var(--color-primary)",
                      marginBottom: "8px",
                    }}
                  >
                    Begin Your Journey
                  </h2>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "16px",
                      color: "var(--color-secondary)",
                      marginBottom: "40px",
                    }}
                  >
                    Tell us about the individuals behind this celebration.
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "32px",
                    }}
                  >
                    {[
                      ["name", "FULL NAME", "text", "Julianne Smith"],
                      ["email", "EMAIL ADDRESS", "email", "hello@example.com"],
                      ["phone", "PHONE NUMBER", "tel", "+62 812 3456 7890"],
                    ].map(([key, label, type, ph]) => (
                      <div
                        key={key}
                        style={{ display: "flex", flexDirection: "column" }}
                      >
                        <label
                          style={{
                            fontFamily: "var(--font-label)",
                            fontSize: "12px",
                            fontWeight: 600,
                            letterSpacing: "0.1em",
                            color: "var(--color-on-surface-variant)",
                            textTransform: "uppercase",
                            marginBottom: "4px",
                          }}
                        >
                          {label}
                        </label>
                        <input
                          type={type}
                          placeholder={ph}
                          value={form[key]}
                          onChange={handleInput(key)}
                          className="form-input-luxury"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "36px",
                      fontWeight: 500,
                      color: "var(--color-primary)",
                      marginBottom: "8px",
                    }}
                  >
                    The Occasion
                  </h2>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "16px",
                      color: "var(--color-secondary)",
                      marginBottom: "40px",
                    }}
                  >
                    Capture the essential details of your momentous day.
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "32px",
                    }}
                  >
                    {[
                      ["date", "WEDDING DATE", "date", ""],
                      ["time", "CEREMONY TIME", "time", ""],
                      ["venue", "ADDRESS", "text", "Château de Villette"],
                      ["city", "CITY & COUNTRY", "text", "Paris, France"],
                    ].map(([key, label, type, ph]) => (
                      <div
                        key={key}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gridColumn:
                            key === "venue" || key === "city"
                              ? "1 / -1"
                              : "auto",
                        }}
                      >
                        <label
                          style={{
                            fontFamily: "var(--font-label)",
                            fontSize: "12px",
                            fontWeight: 600,
                            letterSpacing: "0.1em",
                            color: "var(--color-on-surface-variant)",
                            textTransform: "uppercase",
                            marginBottom: "4px",
                          }}
                        >
                          {label}
                        </label>
                        <input
                          type={type}
                          placeholder={ph}
                          value={form[key]}
                          onChange={handleInput(key)}
                          className="form-input-luxury"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "36px",
                      fontWeight: 500,
                      color: "var(--color-primary)",
                      marginBottom: "8px",
                    }}
                  >
                    Artistic Curation
                  </h2>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "16px",
                      color: "var(--color-secondary)",
                      marginBottom: "40px",
                    }}
                  >
                    Define the scope and aesthetic of your 7arzz Wedding
                    experience.
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "32px",
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <label
                        style={{
                          fontFamily: "var(--font-label)",
                          fontSize: "12px",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          color: "var(--color-on-surface-variant)",
                          textTransform: "uppercase",
                          marginBottom: "4px",
                        }}
                      >
                        GUEST COUNT
                      </label>
                      <select
                        value={form.guests}
                        onChange={handleInput("guests")}
                        className="form-input-luxury"
                      >
                        <option>Intimate (Under 50)</option>
                        <option>Grand (50 - 150)</option>
                        <option>Gala (150+)</option>
                      </select>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <label
                        style={{
                          fontFamily: "var(--font-label)",
                          fontSize: "12px",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          color: "var(--color-on-surface-variant)",
                          textTransform: "uppercase",
                          marginBottom: "4px",
                        }}
                      >
                        ESTIMATED BUDGET
                      </label>
                      <select
                        value={form.budget}
                        onChange={handleInput("budget")}
                        className="form-input-luxury"
                      >
                        <option>$50k - $100k</option>
                        <option>$100k - $250k</option>
                        <option>$250k+</option>
                      </select>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <label
                        style={{
                          fontFamily: "var(--font-label)",
                          fontSize: "12px",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          color: "var(--color-on-surface-variant)",
                          textTransform: "uppercase",
                          marginBottom: "4px",
                        }}
                      >
                        SERVICE PACKAGE
                      </label>
                      <select
                        value={form.service}
                        onChange={handleInput("service")}
                        className="form-input-luxury"
                      >
                        <option>Silver (Collection I)</option>
                        <option>Gold (Collection II)</option>
                        <option>Platinum (Collection III)</option>
                        <option>Diamond (Collection IV)</option>
                        <option>Custom Package</option>
                      </select>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <label
                        style={{
                          fontFamily: "var(--font-label)",
                          fontSize: "12px",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          color: "var(--color-on-surface-variant)",
                          textTransform: "uppercase",
                          marginBottom: "4px",
                        }}
                      >
                        AESTHETIC STYLE
                      </label>
                      <input
                        type="text"
                        placeholder="Minimalist Modern, French Garden..."
                        value={form.style}
                        onChange={handleInput("style")}
                        className="form-input-luxury"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4 */}
              {step === 4 && (
                <div>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "36px",
                      fontWeight: 500,
                      color: "var(--color-primary)",
                      marginBottom: "8px",
                    }}
                  >
                    Final Review
                  </h2>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "16px",
                      color: "var(--color-secondary)",
                      marginBottom: "40px",
                    }}
                  >
                    Ensure every detail reflects your vision before submission.
                  </p>
                  <div
                    style={{
                      background: "var(--color-surface-container-lowest)",
                      borderRadius: "4px",
                      padding: "32px",
                      border: "1px solid rgba(208,197,175,0.15)",
                      marginBottom: "32px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "24px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-label)",
                          fontSize: "12px",
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          color: "var(--color-primary)",
                          textTransform: "uppercase",
                        }}
                      >
                        RESERVATION SUMMARY
                      </span>
                      <span
                        className="material-symbols-outlined filled"
                        style={{ color: "var(--color-primary-container)" }}
                      >
                        auto_awesome
                      </span>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "16px",
                      }}
                    >
                      {[
                        ["Name", form.name || "Your Name"],
                        ["Date", form.date || "To be confirmed"],
                        ["Venue", form.venue || "To be determined"],
                        ["Service", form.service],
                      ].map(([lbl, val]) => (
                        <div key={lbl}>
                          <span
                            style={{
                              fontFamily: "var(--font-body)",
                              fontSize: "14px",
                              color: "rgba(94,94,92,0.6)",
                            }}
                          >
                            {lbl}:{" "}
                          </span>
                          <p
                            style={{
                              fontFamily: "var(--font-body)",
                              fontSize: "16px",
                              fontWeight: 500,
                              color: "var(--color-on-surface)",
                              marginTop: "4px",
                            }}
                          >
                            {val}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "16px",
                    }}
                  >
                    <input
                      type="checkbox"
                      id="terms"
                      checked={form.agreed}
                      onChange={handleInput("agreed")}
                      style={{
                        marginTop: "4px",
                        accentColor: "var(--color-primary)",
                        width: "16px",
                        height: "16px",
                        cursor: "pointer",
                      }}
                    />
                    <label
                      htmlFor="terms"
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "13px",
                        color: "var(--color-secondary)",
                        lineHeight: 1.6,
                        cursor: "pointer",
                      }}
                    >
                      I confirm that all details provided are accurate. I
                      understand that a formal consultation will be scheduled
                      following the review of this reservation request.
                    </label>
                  </div>
                </div>
              )}

              {/* Controls */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "48px",
                  paddingTop: "32px",
                  borderTop: "1px solid rgba(208,197,175,0.2)",
                }}
              >
                <button
                  id="booking-back-btn"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  style={{
                    background: "none",
                    border: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: "var(--font-label)",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    color: "var(--color-secondary)",
                    cursor: "pointer",
                    opacity: step === 1 ? 0 : 1,
                    pointerEvents: step === 1 ? "none" : "auto",
                    textTransform: "uppercase",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--color-primary)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--color-secondary)")
                  }
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "18px" }}
                  >
                    arrow_back
                  </span>{" "}
                  BACK
                </button>
                <button
                  id="booking-next-btn"
                  onClick={handleNext}
                  style={{
                    background: "var(--color-primary)",
                    color: "var(--color-on-primary)",
                    border: "none",
                    padding: "16px 48px",
                    borderRadius: "4px",
                    fontFamily: "var(--font-label)",
                    fontSize: "14px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    boxShadow: "0 8px 24px rgba(115,92,0,0.2)",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "0.9";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "1";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {step === 4 ? (
                    <>
                      <span
                        className="material-symbols-outlined filled"
                        style={{ fontSize: "18px" }}
                      >
                        star
                      </span>{" "}
                      RESERVE NOW
                    </>
                  ) : (
                    <>
                      CONTINUE{" "}
                      <span
                        className="material-symbols-outlined"
                        style={{ fontSize: "18px" }}
                      >
                        arrow_forward
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Success State */
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "96px",
                  height: "96px",
                  borderRadius: "50%",
                  background: "rgba(115,92,0,0.1)",
                  marginBottom: "32px",
                }}
              >
                <span
                  className="material-symbols-outlined filled"
                  style={{ fontSize: "48px", color: "var(--color-primary)" }}
                >
                  check_circle
                </span>
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "48px",
                  fontWeight: 600,
                  color: "var(--color-primary)",
                  marginBottom: "16px",
                }}
              >
                Reserved.
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "18px",
                  color: "var(--color-secondary)",
                  maxWidth: "420px",
                  margin: "0 auto 40px",
                  lineHeight: 1.6,
                }}
              >
                Your vision has been successfully captured. A 7arzz Wedding
                Concierge will reach out within 24 hours to schedule your
                private design consultation.
              </p>
              <button
                id="booking-return-btn"
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                }}
                style={{
                  fontFamily: "var(--font-label)",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  border: "1px solid var(--color-primary)",
                  color: "var(--color-primary)",
                  padding: "16px 40px",
                  background: "transparent",
                  cursor: "pointer",
                  textTransform: "uppercase",
                  transition: "all 0.5s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-primary)";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "var(--color-primary)";
                }}
              >
                Return Home
              </button>
            </div>
          )}
        </div>

        {/* Decorative */}
        <div
          style={{
            marginTop: "100px",
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            gap: "24px",
            opacity: 0.4,
          }}
        >
          <div
            style={{
              height: "1px",
              background:
                "linear-gradient(to right, transparent, rgba(115,92,0,0.3), transparent)",
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-label)",
              fontSize: "10px",
              letterSpacing: "0.4em",
              color: "var(--color-outline)",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            Excellence in every detail
          </p>
          <div
            style={{
              height: "1px",
              background:
                "linear-gradient(to left, transparent, rgba(115,92,0,0.3), transparent)",
            }}
          />
        </div>
      </div>
    </main>
  );
}
