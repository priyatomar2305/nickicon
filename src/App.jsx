import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

export default function App() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="app-root">
      <nav className="navbar navbar-expand-lg navbar-dark site-nav fixed-top">
        <div className="container">
          <a
            className="navbar-brand d-flex align-items-center gap-2"
            href="#home"
          >
            <div className="brand">N</div>
            <div className="brand-text d-none d-sm-block">
              <div className="fw-bold">Nickicon</div>
              <small className="muted">Information Technology Pvt. Ltd.</small>
            </div>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navmenu"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navmenu">
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item">
                <a className="nav-link" href="#product">
                  Product
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#vision">
                  Vision
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#ecosystem">
                  Ecosystem
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
              <li className="nav-item ms-3">
                <a
                  className="btn btn-light btn-sm rounded-pill"
                  href="#contact"
                >
                  Get in Touch
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <header className="hero d-flex align-items-center" id="home">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7 reveal">
              <span className="badge pill">AI · Product · Impact</span>
              <h1 className="hero-title">
                Innovating the Future with{" "}
                <span className="gradient-text">Intelligence & Impact</span>
              </h1>
              <p className="lead muted">
                Nickicon builds AI-powered platforms that transform how people
                learn, grow and work. We design intelligent ecosystems where
                education, employment and innovation come together seamlessly.
              </p>
              <div className="mt-4 d-flex gap-2 flex-wrap">
                <a
                  href="#product"
                  className="btn btn-primary btn-lg rounded-pill"
                >
                  Explore SkillHeed
                </a>
                <a
                  href="#contact"
                  className="btn btn-outline-light btn-lg rounded-pill"
                >
                  Contact Sales
                </a>
              </div>
            </div>

            <div className="col-lg-5 mt-4 mt-lg-0 reveal">
              <div className="card panel">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="mb-0">SkillHeed</h5>
                    <small className="muted">
                      AI-powered EdTech & Hiring Platform
                    </small>
                  </div>
                  <span className="badge bg-primary">Flagship</span>
                </div>

                <p className="muted mt-3">
                  AI-driven assessments, mentor matching, industry-integrated
                  projects and classroom assistants — built for scale and
                  privacy.
                </p>

                <div className="row g-2 mt-2">
                  <div className="col-6">
                    <div className="feature">Adaptive Tests</div>
                  </div>
                  <div className="col-6">
                    <div className="feature">Smart Match</div>
                  </div>
                  <div className="col-6">
                    <div className="feature">Live Projects</div>
                  </div>
                  <div className="col-6">
                    <div className="feature">AI Assistants</div>
                  </div>
                </div>

                <div className="mt-3 d-flex gap-2">
                  <button className="btn btn-sm btn-primary">
                    Request Demo
                  </button>
                  <a className="btn btn-sm btn-outline-primary" href="#contact">
                    Get in Touch
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="product" className="py-5">
          <div className="container">
            <div className="row align-items-center mb-4">
              <div className="col-md-6 reveal">
                <h3 className="fw-bold">
                  SkillHeed — AI-powered EdTech & Hiring
                </h3>
                <p className="muted">
                  Personalized IQ, holistic and skill-based tests aligned with
                  NEP 2020. Match with mentors and access internships, live
                  projects and AI-driven classroom support.
                </p>
              </div>

              <div className="col-md-6 reveal">
                <div className="row g-3">
                  {[
                    [
                      "AI Learning & Assessment",
                      "Personalized tests aligned with NEP 2020.",
                    ],
                    [
                      "Mentor Match System",
                      "Smart mentor recommendations for growth.",
                    ],
                    [
                      "Industry Integration",
                      "Internships, live projects & real tasks.",
                    ],
                    ["Teacher Tools", "Attendance, AI assistance & training."],
                  ].map((f, i) => (
                    <div className="col-sm-6" key={i}>
                      <div className="card small-card">
                        <div className="card-body">
                          <div className="fw-bold">{f[0]}</div>
                          <div className="muted small">{f[1]}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Why Choose */}
            <div className="row g-4 mb-5 reveal">
              <div className="col-lg-4">
                <h4 className="fw-bold">Why Choose Nickicon</h4>
                <p className="muted">
                  A product-first company building scalable, secure and
                  human-centric AI platforms.
                </p>
              </div>

              <div className="col-lg-8">
                <div className="row g-3">
                  {[
                    "100% Product-Based Innovation",
                    "AI-Driven Development",
                    "Scalable Cloud Architecture",
                    "Data Privacy & Enterprise Security",
                    "Human-Centric Design",
                  ].map((t, i) => (
                    <div className="col-md-6" key={i}>
                      <div className="d-flex gap-3 align-items-start p-3 border rounded bg-white">
                        <div className="tick">✓</div>
                        <div>
                          <div className="fw-bold">{t}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="vision" className="py-5 bg-white">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6 reveal">
                <h3 className="fw-bold">Our Vision</h3>
                <p className="muted">
                  To build AI-driven ecosystems that empower individuals and
                  institutions to unlock their true potential through knowledge,
                  innovation, and skills.
                </p>

                <h3 className="fw-bold mt-4">Our Mission</h3>
                <p className="muted">
                  To become India’s most trusted AI-first product company,
                  redefining how learning and hiring happen in the digital age.
                </p>
              </div>

              <div className="col-md-6 reveal">
                <div className="p-4 border rounded">
                  <h5 className="mb-3">Core Pillars</h5>
                  <ul className="mb-0 muted">
                    <li>AI-first product thinking</li>
                    <li>NEP-aligned education models</li>
                    <li>Enterprise-grade security</li>
                    <li>Scalable cloud infrastructure</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="ecosystem" className="py-5">
          <div className="container text-center reveal">
            <h3 className="fw-bold">Nickicon Ecosystem</h3>
            <p className="muted">
              An expanding suite of AI-first products designed for education and
              enterprise.
            </p>

            <div className="row g-4 mt-4">
              <div className="col-md-6">
                <div className="p-4 border rounded h-100">
                  <h5>SkillHeed</h5>
                  <p className="muted">
                    AI-powered EdTech & Hiring Platform — assessments, mentor
                    matching, industry integrations and classroom support.
                  </p>
                  <a className="btn btn-sm btn-primary">Learn More</a>
                </div>
              </div>
              <div className="col-md-6">
                <div className="p-4 border rounded h-100">
                  <h5>Coming Soon</h5>
                  <p className="muted">
                    AI LMS, Recruit Automation Suite, Smart Analytics Platform.
                  </p>
                  <a className="btn btn-sm btn-outline-primary">Notify Me</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-5 bg-white">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6 reveal">
                <h4 className="fw-bold">Get in touch</h4>
                <p className="muted">
                  Nickicon Information Technology Pvt. Ltd.
                  <br />
                  Building Intelligence for the Future.
                </p>
                <p className="mb-1">
                  <strong>📍</strong> Gurugram, Haryana, India
                </p>
                <p className="mb-1">
                  <strong>🌐</strong> www.nickicon.com
                </p>
                <p className="mb-3">
                  <strong>📧</strong> contact@nickicon.com
                </p>

                <a
                  className="btn btn-primary me-2"
                  href="mailto:contact@nickicon.com"
                >
                  Get in Touch
                </a>
                <a
                  className="btn btn-outline-primary"
                  href="mailto:contact@nickicon.com"
                >
                  Email Us
                </a>
              </div>

              <div className="col-lg-6 reveal">
                <form className="p-4 border rounded">
                  <div className="mb-3">
                    <input className="form-control" placeholder="Your name" />
                  </div>
                  <div className="mb-3">
                    <input className="form-control" placeholder="Email" />
                  </div>
                  <div className="mb-3">
                    <textarea
                      className="form-control"
                      rows={4}
                      placeholder="Message"
                    />
                  </div>
                  <button className="btn btn-primary">Send Message</button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-4">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
          <div className="muted">
            © {new Date().getFullYear()} Nickicon Information Technology Pvt.
            Ltd. All rights reserved.
          </div>
          <div className="d-flex gap-3 mt-2 mt-md-0">
            <a href="#" aria-label="twitter">
              Twitter
            </a>
            <a href="#" aria-label="linkedin">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
