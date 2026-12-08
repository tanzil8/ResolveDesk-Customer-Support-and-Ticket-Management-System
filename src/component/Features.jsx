const css = `
.ft{background:#f8fbff;padding:20px 44px 36px;font-family:Inter,system-ui,sans-serif;color:#101b3d;text-align:center}
.ft *{box-sizing:border-box}
.ft-badge{display:inline-block;background:#dbe9ff;color:#0b63f6;font-size:13px;font-weight:600;padding:4px 12px;border-radius:999px}
.ft h2{margin:14px 0 6px;font-size:clamp(25px,2.8vw,34px);font-weight:800;line-height:1.25}
.ft-sub{margin:0 0 26px;font-size:clamp(15px,1.8vw,21px);color:#27345a}
.ft-grid{max-width:1352px;margin:0 auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;text-align:left}
.ft-card{display:flex;align-items:center;gap:28px;padding:16px 24px;background:#fdfeff;border:1px solid #e1eaf8;border-radius:12px;box-shadow:0 3px 10px rgba(30,60,120,.04)}
.ft-icon{width:76px;height:70px;flex:none;border-radius:14px;background:#e8f1ff;display:grid;place-items:center}
.ft-card h3{margin:0 0 8px;font-size:18px;font-weight:700}
.ft-card p{margin:0;font-size:14.5px;line-height:1.45;color:#46537a;max-width:260px}
@media(max-width:1050px){
  .ft{padding-inline:20px}
  .ft-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ft-card{gap:18px;padding:16px}
}
@media(max-width:680px){
  .ft-grid{grid-template-columns:minmax(0,1fr)}
  .ft-icon{width:60px;height:60px}
}
`;

const blue = "#0b63f6";

const features = [
  {
    title: "Ticket Management",
    text: "Manage all customer support requests in one place.",
    icon: (
      <>
        <path d="M4 9h32v7a4 4 0 0 0 0 8v7H4v-7a4 4 0 0 0 0-8z" fill={blue} />
        <path d="M20 15v10" stroke="#fff" strokeWidth="4" />
      </>
    ),
  },
  {
    title: "Team Management",
    text: "Manage support agents and customer accounts.",
    icon: (
      <g fill={blue}>
        <circle cx="15" cy="12" r="7" />
        <circle cx="29" cy="15" r="5" />
        <path d="M2 34c0-18 26-18 26 0zM30 34c0-5-1-8-4-11 7-3 13 2 13 11z" />
      </g>
    ),
  },
  {
    title: "Analytics",
    text: "Understand ticket performance and resolution trends.",
    icon: <path d="M8 34V23M20 34V15M32 34V6" stroke={blue} strokeWidth="8" strokeLinecap="round" />,
  },
  {
    title: "Notifications",
    text: "Keep customers informed about ticket updates.",
    icon: <path d="M20 3c-8 0-11 6-11 13v8l-4 6h30l-4-6v-8c0-7-3-13-11-13zM15 33a5 5 0 0 0 10 0z" fill={blue} />,
  },
  {
    title: "Communication",
    text: "Allow customers and agents to communicate.",
    icon: (
      <>
        <path d="M20 5C10 5 3 11 3 19c0 4 2 8 5 10l-2 7 9-4c12 3 22-4 22-13S30 5 20 5z" fill={blue} />
        <path d="M13 19h.1M20 19h.1M27 19h.1" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: "Secure Access",
    text: "Keep customer and staff information protected.",
    green: true,
    icon: (
      <>
        <path d="M20 3 6 8v11c0 9 6 15 14 18 8-3 14-9 14-18V8z" fill="#119a65" />
        <path d="m13 20 5 5 10-10" fill="none" stroke="#fff" strokeWidth="4" />
      </>
    ),
  },
];

export default function Features() {
  return (
    <section className="ft" id="features">
      <style>{css}</style>
      <span className="ft-badge">⚡ Powerful Features</span>
      <h2>Everything You Need to Manage Customer Support</h2>
      <p className="ft-sub">All your customer support activities in one organized platform.</p>
      <div className="ft-grid">
        {features.map(({ title, text, icon, green }) => (
          <article className="ft-card" key={title}>
            <div className="ft-icon" style={green ? { background: "#e3f5ee" } : undefined}>
              <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">{icon}</svg>
            </div>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
