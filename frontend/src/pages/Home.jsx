import { Link } from "react-router-dom";
import "./Home.css";

const features = [
  {
    icon: "🧠",
    title: "Mental wellness check",
    description: "Take a guided PHQ-9 screening to reflect on how you have been feeling.",
    link: "/phq-test",
    action: "Start PHQ-9",
  },
  {
    icon: "💬",
    title: "Supportive chatbot",
    description: "Explore a calm space to share thoughts and find helpful guidance.",
    link: "/chatbot",
    action: "Open chatbot",
  },
  {
    icon: "🌿",
    title: "Stress assessment",
    description: "Check in with yourself and learn more about your current stress levels.",
    link: "/stress-test",
    action: "Take the test",
  },
  {
    icon: "📅",
    title: "Book an appointment",
    description: "Find the next step and request time with a care professional.",
    link: "/appointment",
    action: "View appointments",
  },
];

export default function Landing() {
  return (
    <div className="landing-page">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR WELLBEING MATTERS</span>
          <h1>A calmer mind starts with <span>one small step.</span></h1>
          <p className="hero-description">
            Welcome to Mental Care Path — a supportive place to check in with
            yourself, explore helpful tools, and take your next step toward wellbeing.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/phq-test">Get started <span aria-hidden="true">→</span></Link>
            <Link className="secondary-button" to="/chatbot">Talk to the chatbot</Link>
          </div>
          <div className="trust-note"><span>✓</span> Take your time. Move at your own pace.</div>
        </div>
        <div className="hero-art" aria-label="Decorative calm wellness illustration">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="sun-glow" />
          <div className="leaf leaf-one">✦</div>
          <div className="leaf leaf-two">✧</div>
          <div className="art-card">
            <div className="art-icon">☁</div>
            <span className="art-small-label">A MOMENT FOR YOU</span>
            <strong>Breathe in.<br />Breathe out.</strong>
            <div className="breath-line"><i /></div>
            <span className="art-caption">You are doing just fine.</span>
          </div>
          <span className="floating-dot dot-one" />
          <span className="floating-dot dot-two" />
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">EXPLORE YOUR TOOLS</span>
            <h2>How can we support you today?</h2>
          </div>
          <p>Choose a starting point that feels right for you.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <Link to={feature.link} className="feature-link">{feature.action} <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>
      <footer className="landing-footer">
        <span>© {new Date().getFullYear()} Mental Care Path</span>
        <span>Small steps. Gentle progress.</span>
      </footer>
    </div>
  );
}
