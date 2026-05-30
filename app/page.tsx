export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Team Leads &amp; HR Managers
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Detect Toxic Communication<br />
          <span className="text-[#58a6ff]">Before It Destroys Your Team</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          ToxiScan connects to Slack and Microsoft Teams to analyze chat messages with AI — surfacing burnout signals, conflict patterns, and toxic behavior in real time.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Scanning for $19/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-4">No credit card required for 7-day trial. Cancel anytime.</p>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[
            ["AI Toxicity Detection", "Flags hostile, dismissive, and passive-aggressive messages"],
            ["Burnout Signals", "Tracks sentiment trends and disengagement over time"],
            ["Actionable Alerts", "Weekly digest with specific recommendations for team leads"]
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-[#58a6ff] font-semibold mb-2 text-sm">{title}</div>
              <div className="text-[#8b949e] text-xs leading-relaxed">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Connect Slack &amp; Microsoft Teams",
              "AI sentiment &amp; toxicity analysis",
              "Real-time alerts for team leads",
              "Weekly communication health report",
              "Up to 5 channels monitored",
              "Priority email support"
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span dangerouslySetInnerHTML={{ __html: feature }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              "How does ToxiScan access our Slack or Teams messages?",
              "ToxiScan uses official OAuth integrations for Slack and Microsoft Teams. You authorize read-only access to specific channels — we never store raw messages, only aggregated sentiment scores."
            ],
            [
              "Is employee privacy protected?",
              "Yes. ToxiScan reports patterns at the channel and team level, not individual employees. No personally identifiable message content is stored or surfaced in reports."
            ],
            [
              "Can I cancel my subscription at any time?",
              "Absolutely. You can cancel anytime from your billing portal. Your access continues until the end of the billing period with no hidden fees."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} ToxiScan. All rights reserved.
      </footer>
    </main>
  );
}
