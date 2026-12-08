const css = `
.bn{background:#f8fbff;padding:20px 44px;font-family:Inter,system-ui,sans-serif;color:#101b3d}
.bn *{box-sizing:border-box}
.bn-strip{max-width:1352px;margin:0 auto;padding:24px 0;background:#eaf1fd;border-radius:14px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.bn-item{display:flex;align-items:center;justify-content:center;gap:22px;padding:0 16px}
.bn-item+.bn-item{border-left:1px solid #c9d6ee}
.bn-item svg{width:40px;height:40px;flex:none}
.bn h3{margin:0 0 6px;font-size:17px;font-weight:700}
.bn p{margin:0;font-size:14px;color:#3d4a6b}
@media(max-width:1000px){
  .bn{padding:20px}
  .bn-strip{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:28px}
  .bn-item{justify-content:flex-start;padding:0 24px}
  .bn-item:nth-child(odd){border-left:0}
}
@media(max-width:560px){
  .bn-strip{grid-template-columns:minmax(0,1fr);row-gap:24px}
  .bn-item+.bn-item{border-left:0}
}
`;

const items = [
  {
    title: "Fast Resolution",
    text: "Resolve issues quickly.",
    icon: <path d="M23 2 7 23h11l-2 15 17-22H21z" fill="#0b63f6" />,
  },
  {
    title: "Reliable Support",
    text: "Track every request.",
    icon: (
      <>
        <path d="M20 3 6 8v11c0 9 6 15 14 18 8-3 14-9 14-18V8z" fill="#119a65" />
        <path d="m13 20 5 5 10-10" fill="none" stroke="#fff" strokeWidth="4" />
      </>
    ),
  },
  {
    title: "Customer Satisfaction",
    text: "Improve customer experience.",
    icon: (
      <g fill="none" stroke="#0b63f6" strokeWidth="3.5" strokeLinecap="round">
        <circle cx="20" cy="20" r="16" />
        <path d="M14 15h.1M26 15h.1M12 24q8 9 16 0" />
      </g>
    ),
  },
  {
    title: "Easy to Use",
    text: "Simple interface.",
    icon: (
      <g stroke="#0b63f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 3v6M5 7l5 5M3 19h6M7 31l5-5M29 8l-4 4" />
        <path d="m18 18 18 7-8 3-3 8z" fill="#0b63f6" />
      </g>
    ),
  },
];

export default function Benefits() {
  return (
    <section className="bn">
      <style>{css}</style>
      <div className="bn-strip">
        {items.map(({ title, text, icon }) => (
          <div className="bn-item" key={title}>
            <svg viewBox="0 0 40 40" aria-hidden="true">{icon}</svg>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}