import { Link } from "react-router";

const css = `
.fr{background:#142044;color:#fff;font-family:Inter,system-ui,sans-serif}
.fr *{box-sizing:border-box}
.fr a{color:#fff;text-decoration:none}
.fr a:hover{color:#6ea8ff}
.fr-wrap{max-width:1440px;margin:0 auto;padding:30px 52px 28px 60px;display:grid;grid-template-columns:2.1fr 1fr 1fr 1fr auto;gap:30px;align-items:start}
.fr-brand{display:flex;gap:16px;align-items:flex-start;padding-top:6px}
.fr-brand svg{flex:none}
.fr-brand h3{margin:0 0 8px;font-size:21px}
.fr-brand p{margin:0;font-size:12.5px;line-height:1.6;max-width:270px;color:#dbe2f5}
.fr h4{margin:0 0 16px;font-size:16px}
.fr ul{list-style:none;margin:0;padding:0;display:grid;gap:9px;font-size:13.5px}
.fr-social{display:flex;gap:24px;padding-top:6px}
.fr-social svg{width:22px;height:22px;display:block;fill:currentColor}
.fr-copy{border-top:1px solid #2b3860;text-align:center;padding:22px 16px;font-size:13px;color:#dbe2f5}
@media(max-width:1000px){
  .fr-wrap{grid-template-columns:repeat(3,minmax(0,1fr));padding:32px 24px}
  .fr-brand,.fr-social{grid-column:1/-1}
}
@media(max-width:520px){
  .fr-wrap{grid-template-columns:repeat(2,minmax(0,1fr))}
}
`;

const columns = [
  ["Quick Links", [["Home", "/"], ["Features", "/#features"], ["FAQ", "/#faq"]]],
  ["Support", [["Contact", "/contact"], ["Help Center", "/help"]]],
  ["Legal", [["Privacy Policy", "/privacy"], ["Terms", "/terms"]]],
];

// Apne social links yahan lagayein
const socials = [
  ["GitHub", "https://github.com", <path d="M12 1a11 11 0 0 0-3.5 21.4c.6.1.8-.2.8-.5v-2c-3.100.7-3.700-1.4-3.700-1.4-.5-1.300-1.200-1.600-1.200-1.600-1-.7.1-.7.100-.7 1.100.1 1.700 1.100 1.700 1.100 1 1.700 2.600 1.200 3.200.9.1-.7.4-1.200.7-1.500-2.500-.3-5.100-1.200-5.100-5.400 0-1.200.4-2.200 1.100-2.900-.1-.3-.5-1.400.1-2.900 0 0 1-.3 3 1.100a10.500 10.500 0 0 1 5.600 0c2.100-1.400 3-1.100 3-1.100.6 1.500.2 2.600.1 2.900.7.800 1.100 1.700 1.100 2.900 0 4.200-2.600 5.100-5.100 5.400.4.3.8 1 .8 2.100v3.100c0 .3.2.7.8.5A11 11 0 0 0 12 1z" />],
  ["LinkedIn", "https://linkedin.com", <path fillRule="evenodd" d="M2 2h20v20H2zM5 10v9h3v-9zM6.500 5a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zM10 10v9h3v-5c0-2 3-2 3 0v5h3v-6c0-4-4.500-4-6-2v-1z" />],
  ["Twitter", "https://twitter.com", <path d="M23 5a9 9 0 0 1-2.600.7 4.500 4.500 0 0 0 2-2.500 9 9 0 0 1-2.900 1.100 4.500 4.500 0 0 0-7.700 4.100A13 13 0 0 1 2.500 3.700a4.500 4.500 0 0 0 1.400 6 4.500 4.500 0 0 1-2-.6c0 2.200 1.500 4 3.600 4.500a4.500 4.500 0 0 1-2 .1 4.500 4.500 0 0 0 4.200 3.100A9 9 0 0 1 1 18.700 13 13 0 0 0 21 7.100a9 9 0 0 0 2-2.100z" />],
  ["YouTube", "https://youtube.com", <path fillRule="evenodd" d="M5 5h14q4 0 4 4v6q0 4-4 4H5q-4 0-4-4V9q0-4 4-4zm5 4v6l6-3z" />],
];

export default function Footer() {
  return (
    <footer className="fr">
      <style>{css}</style>
      <div className="fr-wrap">
        <div className="fr-brand">
          <svg width="40" height="40" viewBox="0 0 34 34" fill="none" stroke="#2f7cff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 17a12 12 0 0 1 24 0v6a7 7 0 0 1-7 7h-4M5 15H3v9h5v-9H5M29 15h2v9h-5v-9h3M13 19h.1M17 19h.1M21 19h.1" />
          </svg>
          <div>
            <h3>ResolveDesk</h3>
            <p>A simple and reliable platform to manage customer support and resolve issues faster.</p>
          </div>
        </div>

        {columns.map(([title, links]) => (
          <div key={title}>
            <h4>{title}</h4>
            <ul>
              {links.map(([label, to]) => (
                <li key={label}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}

        <div className="fr-social">
          {socials.map(([name, url, icon]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg>
            </a>
          ))}
        </div>
      </div>
      <div className="fr-copy">© 2026 ResolveDesk. All rights reserved.</div>
    </footer>
  );
}
