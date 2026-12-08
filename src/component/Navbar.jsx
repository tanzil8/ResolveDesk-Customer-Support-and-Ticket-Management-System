import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";

const links = [
  { label: "Home", hash: "" },
  { label: "Features", hash: "#features" },
  { label: "How It Works", hash: "#how-it-works" },
  { label: "FAQ", hash: "#faq" },
];

const css = `
.rd-nav{position:sticky;top:0;z-index:50;background:#fff;font-family:Inter,system-ui,sans-serif;box-shadow:0 1px 8px rgba(20,40,90,.05)}
.rd-nav *{box-sizing:border-box}
.rd-wrap{max-width:1440px;margin:0 auto;height:70px;padding:0 44px 0 60px;display:flex;align-items:center;justify-content:space-between;position:relative}
.rd-logo{display:flex;align-items:center;gap:12px;font-size:22px;font-weight:700;color:#101b3d;text-decoration:none}
.rd-links{display:flex;gap:35px;position:absolute;left:50%;transform:translateX(-54%)}
.rd-link{padding:8px 0 6px;font-size:14px;font-weight:600;color:#101b3d;text-decoration:none;border-bottom:2px solid transparent}
.rd-link:hover,.rd-link.active{color:#0b63f6}
.rd-link.active{border-bottom-color:#0b63f6}
.rd-actions{display:flex;gap:14px}
.rd-btn{height:37px;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-size:14px;font-weight:600;text-decoration:none;white-space:nowrap}
.rd-signin{padding:0 18px;background:#edf3fd;border:1px solid #dde7f8;color:#101b3d}
.rd-start{padding:0 17px;background:#0b63f6;color:#fff}
.rd-start:hover{background:#0953d1}
.rd-toggle{display:none;background:none;border:0;font-size:26px;color:#101b3d;cursor:pointer}
@media(max-width:900px){
  .rd-wrap{padding:0 20px}
  .rd-toggle{display:block}
  .rd-links,.rd-actions{display:none}
  .rd-open .rd-wrap{height:auto;min-height:70px;flex-wrap:wrap;padding-top:14px;padding-bottom:14px}
  .rd-open .rd-links{display:flex;flex-direction:column;align-items:flex-start;gap:8px;position:static;transform:none;width:100%;order:3;margin:12px 0}
  .rd-open .rd-actions{display:flex;order:4;width:100%}
}
`;

function Logo() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="#0b63f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 17a12 12 0 0 1 24 0v6a7 7 0 0 1-7 7h-4" />
      <path d="M5 15H3v9h5v-9H5M29 15h2v9h-5v-9h3" />
      <path d="M13 19h.1M17 19h.1M21 19h.1" />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { hash, key } = useLocation();

  // Link click par us section tak scroll, aur mobile menu band
  useEffect(() => {
    setOpen(false);
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }, [hash, key]);

  return (
    <header className={open ? "rd-nav rd-open" : "rd-nav"}>
      <style>{css}</style>
      <div className="rd-wrap">
        <Link to="/" className="rd-logo">
          <Logo /> ResolveDesk
        </Link>

        <button className="rd-toggle" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? "✕" : "☰"}
        </button>

        <nav className="rd-links">
          {links.map((l) => (
            <Link key={l.label} to={"/" + l.hash} className={hash === l.hash ? "rd-link active" : "rd-link"}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="rd-actions">
          <Link to="/signin" className="rd-btn rd-signin">Sign In</Link>
          <Link to="/signup" className="rd-btn rd-start">Get Started Free</Link>
        </div>
      </div>
    </header>
  );
}
