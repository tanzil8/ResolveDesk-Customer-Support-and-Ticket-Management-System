import { Link } from "react-router";

const css = `
.wc{background:linear-gradient(100deg,#f8fbff,#eaf2ff);padding:30px 24px 24px 58px;font-family:Inter,system-ui,sans-serif;color:#101b3d;overflow:hidden}
.wc *{box-sizing:border-box}
.wc-wrap{max-width:1350px;margin:0 auto;display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);gap:20px;align-items:center}
.wc-badge{display:inline-block;background:#dbe9ff;color:#0b63f6;font-size:13px;font-weight:600;padding:4px 12px;border-radius:999px}
.wc h2{margin:14px 0;font-size:clamp(27px,2.9vw,40px);line-height:1.15;font-weight:800}
.wc-intro{margin:0 0 24px;font-size:16px;line-height:1.55;max-width:540px}
.wc-row{display:flex;flex-wrap:wrap;gap:24px 50px;align-items:flex-start}
.wc-cta{background:#0b63f6;color:#fff;text-decoration:none;font-weight:600;font-size:14px;padding:15px 30px;border-radius:999px;margin-top:20px}
.wc ul{list-style:none;margin:0;padding:0;display:grid;gap:14px;font-size:14.5px;font-weight:600;text-align:left}
.wc li::before{content:"✔";color:#0b63f6;margin-right:16px;font-size:18px}
.wc-art{width:100%;height:auto;display:block}
@media(max-width:900px){
  .wc{padding:36px 20px}
  .wc-wrap{grid-template-columns:minmax(0,1fr);text-align:center}
  .wc-intro{margin-inline:auto}
  .wc-row{flex-direction:column;align-items:center}
  .wc-cta{margin-top:0}
}
`;

const menu = ["Dashboard", "Tickets", "Customers", "Reports", "Settings"];
const line =
  "M122 112C135 112 140 70 155 70S170 94 183 94S200 68 214 72S232 110 248 106S268 74 282 78S300 102 316 98S334 52 348 52S366 100 380 100";
const stats = [
  ["Avg Resolution Time", "2.5h", "↓ 20%", 114],
  ["Customer Satisfaction", "98%", "↑ 5%", 240],
  ["Total Tickets", "1,248", "↑ 12%", 370],
];

function Analytics() {
  return (
    <svg className="wc-art" viewBox="480 965 540 275" role="img" aria-label="ResolveDesk analytics overview">
      <path d="M485 1080C500 970 640 1015 720 980S930 965 995 1020S1020 1190 930 1228S680 1200 570 1225S470 1170 485 1080Z" fill="#cfe0ff" opacity=".6" />
      <g transform="matrix(1 .043 -.058 1 512 992)">
        <rect width="478" height="208" rx="8" fill="#fff" style={{ filter: "drop-shadow(0 10px 14px rgba(20,50,110,.2))" }} />
        <path d="M8 0H100V208H8Q0 208 0 200V8Q0 0 8 0Z" fill="#14234b" />
        <circle cx="19" cy="20" r="8" fill="none" stroke="#3b82f6" strokeWidth="3" />
        <text x="32" y="23" fill="#fff" fontSize="9" fontWeight="700">ResolveDesk</text>
        <rect x="7" y="39" width="86" height="21" rx="4" fill="#0b63f6" />
        {menu.map((m, i) => (
          <g key={m}>
            <rect x="15" y={46 + i * 24} width="7" height="7" rx="1.5" fill="none" stroke="#fff" />
            <text x="29" y={53 + i * 24} fill="#fff" fontSize="8">{m}</text>
          </g>
        ))}
        <g fill="#101b3d">
          <text x="113" y="23" fontSize="12" fontWeight="700">Analytics Overview</text>
          <rect x="390" y="10" width="76" height="18" rx="4" fill="#f2f5fb" />
          <text x="397" y="22" fontSize="7">Last 30 days ⌄</text>
        </g>
        {[62, 84, 106, 128].map((y) => (
          <line key={y} x1="120" x2="385" y1={y} y2={y} stroke="#e9eef7" />
        ))}
        <path d={`${line}V128H122Z`} fill="#0b63f6" opacity=".08" />
        <path d={line} fill="none" stroke="#0b63f6" strokeWidth="1.8" />
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => (
          <text key={m} x={120 + i * 51} y="138" fontSize="6" fill="#7b86a3">{m}</text>
        ))}
        <g fill="none" strokeWidth="17" transform="rotate(-90 430 82)">
          <circle cx="430" cy="82" r="29" stroke="#0b63f6" />
          <circle cx="430" cy="82" r="29" stroke="#8ab6ff" strokeDasharray="65 200" />
          <circle cx="430" cy="82" r="29" stroke="#cfe0ff" strokeDasharray="28 200" />
        </g>
        {stats.map(([label, value, change, x]) => (
          <g key={label} fill="#101b3d">
            <rect x={x - 6} y="146" width={x > 300 ? 102 : 118} height="54" rx="6" fill="#f8faff" />
            <text x={x} y="160" fontSize="8" fontWeight="600">{label}</text>
            <text x={x} y="186" fontSize="16" fontWeight="800">
              {value}
              <tspan dx="6" fontSize="8" fill="#16a36a">{change}</tspan>
            </text>
          </g>
        ))}
      </g>
      <path d="M973 984l3 14M986 979l-5 22M1009 992l-17 12" stroke="#0b63f6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function WhyChoose() {
  return (
    <section className="wc" id="why-choose">
      <style>{css}</style>
      <div className="wc-wrap">
        <div>
          <span className="wc-badge">⚡ Why Choose ResolveDesk</span>
          <h2>Better Support. Better<br />Customer Experience.</h2>
          <p className="wc-intro">ResolveDesk helps businesses organize customer support, manage complaints, and improve response times.</p>
          <div className="wc-row">
            <Link to="/signup" className="wc-cta">Get Started Free →</Link>
            <ul>
              <li>Organized Support Workflow</li>
              <li>Faster Issue Tracking</li>
              <li>Better Team Collaboration</li>
              <li>Transparent Ticket Updates</li>
            </ul>
          </div>
        </div>
        <Analytics />
      </div>
    </section>
  );
}
