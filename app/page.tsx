export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-mono">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          DevOps Infrastructure Tool
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
          Multi-Cloud Failover Plans,{" "}
          <span className="text-[#58a6ff]">Generated Instantly</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          When AWS, GCP, or Azure goes down, your team needs a plan in minutes — not hours.
          Input your infrastructure and get automated failover procedures, service mappings,
          and migration scripts ready to execute.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start for $99/mo — Get Instant Access
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No lock-in.</p>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            { title: "Automated Scripts", desc: "Ready-to-run migration scripts for Terraform, Pulumi, and CLI tools." },
            { title: "Service Mapping", desc: "Equivalent services across AWS, GCP, Azure, and DigitalOcean mapped automatically." },
            { title: "Step-by-Step Plans", desc: "Prioritized runbooks your team can execute under pressure without guesswork." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <h3 className="text-[#58a6ff] font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <p className="text-[#58a6ff] font-semibold text-sm mb-2 uppercase tracking-widest">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$99</p>
          <p className="text-[#8b949e] mb-6">/month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              "Unlimited failover plan generations",
              "Support for AWS, GCP, Azure, DO",
              "Terraform & Pulumi script export",
              "Slack & PagerDuty alert integration",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the failover plan generator work?",
              a: "You describe your current cloud infrastructure — services, regions, dependencies — and the system generates a prioritized runbook with equivalent services on alternative providers, migration scripts, and DNS/routing changes needed to restore operations."
            },
            {
              q: "Which cloud providers are supported?",
              a: "AWS, Google Cloud Platform, Microsoft Azure, and DigitalOcean are fully supported. The tool maps services across all four providers so you always have a viable fallback regardless of which provider experiences an outage."
            },
            {
              q: "Can I export the plans and scripts?",
              a: "Yes. Every generated plan can be exported as a PDF runbook, and all infrastructure scripts are available as Terraform or Pulumi files ready to apply immediately during an incident."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Cloud Outage Contingency Planner. All rights reserved.
      </footer>
    </main>
  );
}
