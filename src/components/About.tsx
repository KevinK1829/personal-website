const highlights = [
  {
    label: 'Education',
    title: 'UIUC',
    sub: 'Actuarial Science + CS Minor · Class of 2026',
    color: '#3b82f6',
  },
  {
    label: 'Experience',
    title: 'Sammons Financial',
    sub: 'Incoming Data Engineer · Annuity PM Team',
    color: '#10b981',
  },
  {
    label: 'Next Step',
    title: 'MCS @ UIUC',
    sub: 'Pursuing guaranteed admission · Decision Summer 2027',
    color: '#a78bfa',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 border-t border-site-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold text-white mb-8">About</h2>

          <div className="space-y-5 text-slate-300 leading-relaxed text-[15px]">
            <p>
              I'm Kevin, a junior at the University of Illinois Urbana-Champaign studying
              Actuarial Science with a Computer Science minor. This summer I'm joining
              Sammons Financial Group as a Data Engineer on the Annuity Product Management
              team — my second rotation there, after a first stint in Life Reinsurance.
            </p>
            <p>
              Being first-gen — Native American and Latino — means I've had to build the map
              as I go. My bet: combine an actuarial foundation (probability, financial modeling,
              risk) with real software engineering chops. It's a differentiator I'm leaning into
              hard. UIUC also has me pursuing guaranteed admission into their Master of Computer
              Science program, with a decision expected Summer 2027 pending my bachelor's.
            </p>
            <p>
              When I'm not coding or studying: I follow the NBA too closely, lift consistently,
              think too hard about personal finance, and explore Chicago whenever I get the chance.
            </p>
          </div>

          {/* Highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
            {highlights.map((card) => (
              <div
                key={card.label}
                className="p-4 bg-site-card rounded-xl border border-site-border"
                style={{ borderLeft: `2px solid ${card.color}` }}
              >
                <p
                  className="text-[10px] font-mono uppercase tracking-widest mb-1.5 font-semibold"
                  style={{ color: card.color }}
                >
                  {card.label}
                </p>
                <p className="text-sm font-semibold text-white">{card.title}</p>
                <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{card.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
