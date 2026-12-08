import { Link } from "react-router";

const css = `
.hr{background:linear-gradient(110deg,#fbfdff,#eaf2ff);font-family:Inter,system-ui,sans-serif;color:#101b3d;overflow:hidden}
.hr *{box-sizing:border-box}
.hr-wrap{max-width:1440px;margin:0 auto;padding:48px 24px 36px 66px;display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);gap:20px;align-items:center}
.hr-badge{display:inline-block;background:#d8e7ff;color:#0b63f6;font-size:14px;font-weight:600;padding:5px 12px;border-radius:999px}
.hr h1{font-size:clamp(34px,4.5vw,64px);line-height:1.13;letter-spacing:-.02em;margin:22px 0;font-weight:800}
.hr h1 span{color:#0b63f6;display:inline-block;border-bottom:4px solid #a9c8ff;border-radius:0 0 50% 50%/0 0 8px 8px}
.hr p{font-size:clamp(15px,1.3vw,18px);line-height:1.55;max-width:490px;margin:0 0 26px}
.hr-actions{display:flex;flex-wrap:wrap;gap:24px;align-items:center}
.hr-cta{background:#0b63f6;color:#fff;text-decoration:none;font-weight:600;padding:14px 27px;border-radius:999px;box-shadow:0 8px 18px rgba(11,99,246,.25)}
.hr-demo{display:flex;align-items:center;gap:10px;background:none;border:0;font:600 15px inherit;color:#101b3d;cursor:pointer}
.hr-play{width:38px;height:38px;border:2px solid #0b63f6;border-radius:50%;display:grid;place-items:center;color:#0b63f6;font-size:13px}
.hr-trust{display:flex;align-items:center;margin-top:30px;font-size:13px;font-weight:600}
.hr-av{width:34px;height:34px;border-radius:50%;border:2px solid #fff;margin-right:-9px;display:grid;place-items:center;font-size:12px;color:#fff}
.hr-trust b{margin-left:20px}
.hr-art{width:100%;height:auto;display:block}
@media(max-width:900px){
  .hr-wrap{grid-template-columns:minmax(0,1fr);padding:36px 20px;text-align:center}
  .hr p{margin-inline:auto}
  .hr-actions,.hr-trust{justify-content:center}
}
`;

const stats = [
  ["Total Tickets", "1,248", "+12%", "#0b63f6"],
  ["Open Tickets", "342", "+8%", "#3b82f6"],
  ["In Progress", "198", "+5%", "#f59e0b"],
  ["Resolved", "708", "+15%", "#16a36a"],
];
const menu = ["Dashboard", "Tickets", "Customers", "Reports", "Settings"];
const line =
  "M112 202C130 202 135 175 155 175S180 198 200 196S225 168 245 170S270 195 295 192S325 175 345 177S375 195 395 188S420 160 440 163";

function Dashboard() {
  return (
    <svg className="hr-art" viewBox="465 65 545 330" role="img" aria-label="ResolveDesk dashboard preview">
      <path d="M455 180C470 90 560 130 640 85S880 60 970 110S1010 300 930 370S700 330 580 360S440 270 455 180Z" fill="#cfe0ff" opacity=".6" />
      <g transform="matrix(1 .064 -.09 1 506 84)">
        <rect width="471" height="258" rx="8" fill="#fff" style={{ filter: "drop-shadow(0 12px 16px rgba(20,50,110,.2))" }} />
        <path d="M8 0H98V258H8Q0 258 0 250V8Q0 0 8 0Z" fill="#14234b" />
        <circle cx="20" cy="22" r="8" fill="none" stroke="#3b82f6" strokeWidth="3" />
        <text x="33" y="25" fill="#fff" fontSize="9" fontWeight="700">ResolveDesk</text>
        <rect x="7" y="45" width="84" height="21" rx="4" fill="#0b63f6" />
        {menu.map((m, i) => (
          <g key={m}>
            <rect x="15" y={52 + i * 25} width="7" height="7" rx="1.5" fill="none" stroke="#fff" />
            <text x="29" y={59 + i * 25} fill="#fff" fontSize="8">{m}</text>
          </g>
        ))}
        <text x="112" y="24" fontSize="13" fontWeight="700" fill="#101b3d">Dashboard</text>
        <rect x="192" y="11" width="105" height="18" rx="5" fill="#f2f5fb" />
        <text x="200" y="23" fontSize="7" fill="#7b86a3">⌕ Search tickets...</text>
        <circle cx="448" cy="21" r="11" fill="#c98f6b" />
        <text x="412" y="25" fontSize="11">🔔</text>
        {stats.map(([label, value, change, color], i) => (
          <g key={label} transform={`translate(${108 + i * 89} 43)`}>
            <rect width="82" height="79" rx="6" fill="#f8faff" stroke="#e6ecf7" />
            <rect x="9" y="8" width="18" height="18" rx="4" fill={color} />
            <g fontSize="8" fill="#101b3d">
              <text x="9" y="42">{label}</text>
              <text x="9" y="58" fontSize="15" fontWeight="700">{value}</text>
              <text x="9" y="71" fill="#16a36a">↗ {change}</text>
            </g>
          </g>
        ))}
        <text x="110" y="141" fontSize="9" fontWeight="700" fill="#101b3d">Ticket Overview</text>
        <rect x="384" y="133" width="74" height="17" rx="4" fill="#f2f5fb" />
        <text x="391" y="144" fontSize="7" fill="#101b3d">Last 30 days ⌄</text>
        {[165, 188, 211, 234].map((y) => (
          <line key={y} x1="110" x2="455" y1={y} y2={y} stroke="#edf1f8" />
        ))}
        <path d={`${line}V234H112Z`} fill="#0b63f6" opacity=".08" />
        <path d={line} fill="none" stroke="#0b63f6" strokeWidth="1.8" />
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"].map((m, i) => (
          <text key={m} x={112 + i * 52} y="248" fontSize="6" fill="#7b86a3">{m}</text>
        ))}
      </g>
      <g transform="translate(868 288)">
        <rect width="130" height="68" rx="11" fill="#fff" style={{ filter: "drop-shadow(0 8px 12px rgba(20,50,110,.18))" }} />
        <rect x="11" y="15" width="38" height="38" rx="9" fill="#e8f1ff" />
        <path d="M21 43V35M30 43V29M39 43V23" stroke="#0b63f6" strokeWidth="5" />
        <text x="56" y="28" fontSize="17" fontWeight="800" fill="#16a36a">+15%</text>
        <text x="56" y="43" fontSize="8" fontWeight="600" fill="#101b3d">More Resolved</text>
        <text x="56" y="54" fontSize="8" fontWeight="600" fill="#101b3d">This Month</text>
      </g>
      <path d="M958 88l3 15M973 77l-4 25M999 91l-17 14" stroke="#0b63f6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hr">
      <style>{css}</style>
      <div className="hr-wrap">
        <div>
          <span className="hr-badge">⚡ Smart Support. Happier Customers.</span>
          <h1>Resolve Customer<br />Issues, <span>Faster.</span></h1>
          <p>Manage customer complaints, track support requests, and deliver better customer experiences with one simple platform.</p>
          <div className="hr-actions">
            <Link to="/signup" className="hr-cta">Get Started Free →</Link>
            <button className="hr-demo" type="button">
              <span className="hr-play">▶</span> Watch Demo
            </button>
          </div>
          <div className="hr-trust">
            {["#8b5e4a", "#37548f", "#6d4c7d", "#3f7a6b", "#8a6a3a"].map((c, i) => (
              <span key={c} className="hr-av" style={{ background: c }}>{"ASMHK"[i]}</span>
            ))}
            <b>Trusted by 10,000+ businesses</b>
          </div>
        </div>
        <Dashboard />
      </div>
    </section>
  );
}
