import { Fragment } from "react";
import { Link } from "react-router";

const css = `
.hw{background:linear-gradient(100deg,#fbfdff,#eef4ff);padding:30px 44px 54px 56px;font-family:Inter,system-ui,sans-serif;color:#101b3d}
.hw *{box-sizing:border-box}
.hw-wrap{max-width:1340px;margin:0 auto;display:grid;grid-template-columns:minmax(0,31fr) minmax(0,69fr);gap:24px;align-items:center}
.hw-badge{display:inline-block;background:#dbe9ff;color:#0b63f6;font-size:13px;font-weight:600;padding:4px 12px;border-radius:999px}
.hw h2{margin:14px 0 12px;font-size:clamp(27px,2.7vw,36px);line-height:1.18;font-weight:800}
.hw-intro{margin:0 0 24px;font-size:16px;line-height:1.5;max-width:360px}
.hw-cta{display:inline-block;background:#0b63f6;color:#fff;text-decoration:none;font-weight:600;font-size:14px;padding:13px 27px;border-radius:999px}
.hw-steps{display:flex;align-items:stretch;gap:14px}
.hw-card{position:relative;flex:1;min-width:0;text-align:center;background:#fcfdff;border:1px solid #dfe8f8;border-radius:14px;padding:34px 12px 18px}
.hw-num{position:absolute;top:15px;left:20px;width:38px;height:38px;border-radius:50%;background:#4285f4;color:#fff;display:grid;place-items:center;font-size:14px;font-weight:700}
.hw-icon{width:74px;height:64px;margin:0 auto 18px;border-radius:14px;background:#e8f1ff;display:grid;place-items:center}
.hw-card h3{margin:0 0 8px;font-size:16px;font-weight:700}
.hw-card p{margin:0 auto;font-size:13.5px;line-height:1.45;color:#46537a;max-width:200px}
.hw-arrow{align-self:center;color:#0b63f6;font-size:28px}
@media(max-width:1100px){
  .hw{padding:32px 20px}
  .hw-wrap{grid-template-columns:minmax(0,1fr);text-align:center}
  .hw-intro{margin-inline:auto}
}
@media(max-width:700px){
  .hw-steps{flex-direction:column;max-width:360px;width:100%;margin:0 auto}
  .hw-arrow{transform:rotate(90deg)}
}
`;

const steps = [
  {
    title: "Create Your Account",
    text: "Sign up and access your personal support dashboard.",
    icon: (
      <>
        <g fill="#0b63f6">
          <circle cx="16" cy="11" r="8" />
          <path d="M2 36c0-20 28-20 28 0z" />
        </g>
        <path d="M32 14v12M26 20h12" stroke="#0b63f6" strokeWidth="4" />
      </>
    ),
  },
  {
    title: "Submit a Ticket",
    text: "Describe your problem and submit a support request.",
    icon: (
      <>
        <path d="M4 9h32v7a4 4 0 0 0 0 8v7H4v-7a4 4 0 0 0 0-8z" fill="#0b63f6" />
        <path d="M20 15v10" stroke="#fff" strokeWidth="4" />
      </>
    ),
  },
  {
    title: "Track & Get Updates",
    text: "Follow your ticket until your issue is resolved.",
    green: true,
    icon: (
      <>
        <circle cx="20" cy="20" r="17" fill="#119a65" />
        <path d="m12 20 6 6 11-12" fill="none" stroke="#fff" strokeWidth="4" />
      </>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="hw" id="how-it-works">
      <style>{css}</style>
      <div className="hw-wrap">
        <div>
          <span className="hw-badge">⚡ Simple Process</span>
          <h2>Get Support in Three<br />Simple Steps</h2>
          <p className="hw-intro">Resolve your issues through a simple and transparent support process.</p>
          <Link to="/signup" className="hw-cta">Get Started Free →</Link>
        </div>
        <div className="hw-steps">
          {steps.map(({ title, text, icon, green }, i) => (
            <Fragment key={title}>
              {i > 0 && <span className="hw-arrow" aria-hidden="true">→</span>}
              <article className="hw-card">
                <span className="hw-num">0{i + 1}</span>
                <div className="hw-icon" style={green ? { background: "#e3f5ee" } : undefined}>
                  <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">{icon}</svg>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
