const css = `
.fq{background:#f8fbff;padding:18px 44px 28px 58px;font-family:Inter,system-ui,sans-serif;color:#101b3d}
.fq *{box-sizing:border-box}
.fq-wrap{max-width:1340px;margin:0 auto;display:grid;grid-template-columns:minmax(0,35fr) minmax(0,32fr) minmax(0,32fr);gap:24px 40px;align-items:start}
.fq-badge{display:inline-block;background:#dbe9ff;color:#0b63f6;font-size:13px;font-weight:600;padding:3px 12px;border-radius:999px}
.fq h2{margin:12px 0 8px;font-size:clamp(23px,2.2vw,29px);font-weight:800;line-height:1.25}
.fq-intro{margin:0;font-size:14px;line-height:1.5}
.fq-col{display:grid;gap:7px;align-content:start}
.fq details{background:#fff;border:1px solid #dfe8f8;border-radius:10px}
.fq summary{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 18px 8px 22px;font-size:14px;font-weight:600;cursor:pointer;list-style:none}
.fq summary::-webkit-details-marker{display:none}
.fq summary::after{content:"+";font-size:21px;font-weight:400;line-height:1}
.fq details[open] summary::after{content:"−"}
.fq details p{margin:0;padding:0 22px 14px;font-size:13.5px;line-height:1.55;color:#46537a}
@media(max-width:1100px){
  .fq{padding:28px 20px}
  .fq-wrap{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
  .fq-head{grid-column:1/-1;text-align:center;margin-bottom:8px}
}
@media(max-width:700px){
  .fq-wrap{grid-template-columns:minmax(0,1fr);gap:7px}
}
`;

// Jawab screenshot mein nahi thay, is liye inhein apne hisaab se badlein
const columns = [
  [
    ["What is ResolveDesk?", "ResolveDesk is a platform to manage customer complaints and support requests."],
    ["How can I create a support ticket?", "Sign in, describe your problem and submit a support request from your dashboard."],
    ["Can I track my complaint?", "Yes. You can follow your ticket from your dashboard until it is resolved."],
  ],
  [
    ["How can I communicate with support agents?", "You can send messages to agents about your ticket."],
    ["How do I know when my issue is resolved?", "You receive an update when your ticket status changes."],
    ["Is my account information secure?", "Access is protected so that customer and staff information stays private."],
  ],
];

export default function Faq() {
  return (
    <section className="fq" id="faq">
      <style>{css}</style>
      <div className="fq-wrap">
        <div className="fq-head">
          <span className="fq-badge">Got Questions?</span>
          <h2>Frequently Asked Questions</h2>
          <p className="fq-intro">Find answers to common questions about using ResolveDesk.</p>
        </div>
        {columns.map((column, i) => (
          <div className="fq-col" key={i}>
            {column.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
