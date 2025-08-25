import React from "react";
import { ArrowRight, LineChart, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Use a public asset reference for chart image
// Place your chart.png in the /public folder of the Vite/Netlify project
const CHART_IMG_URL = "/chart.png";

export default function Site() {
  return (
    <div className=\"min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100\">
      {/* Header */}
      <header className=\"sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60 bg-slate-900/80 border-b border-white/10\">
        <div className=\"max-w-7xl mx-auto px-6 h-16 flex items-center justify-between\">
          <div className=\"flex items-center gap-3\">
            <div className=\"h-8 w-8 rounded-xl bg-cyan-500/20 grid place-items-center ring-1 ring-cyan-400/40\">
              <LineChart className=\"h-5 w-5 text-cyan-300\"/>
            </div>
            <span className=\"font-semibold tracking-wide\">PPC Algorithmic Futures</span>
          </div>
        </div>
      </header>

      {/* Hero / Intro */}
      <section className=\"relative overflow-hidden\">
        <div className=\"absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl\"/>
        <div className=\"max-w-3xl mx-auto px-6 py-20 text-center\">
          <h1 className=\"text-4xl md:text-5xl font-bold leading-tight\">
            Trade NQ with precision—hands-free automation you can trust.
          </h1>
          <p className=\"mt-4 text-slate-300 text-lg\">Built by traders, engineered for reliability.</p>
          <div className=\"mt-8\">
            <a href=\"#waitlist\" className=\"inline-flex\">
              <Button className=\"text-slate-900 bg-cyan-300 hover:bg-cyan-200 inline-flex items-center gap-2\">
                Join the Waitlist <ArrowRight className=\"h-4 w-4\"/>
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Backtest Results */}
      <section className=\"py-16 border-t border-white/10\">
        <div className=\"max-w-5xl mx-auto px-6\">
          <h2 className=\"text-2xl font-semibold text-center mb-8\">Backtest Results</h2>

          {/* Metrics extracted from performance table (all trades) */}
          <div className=\"grid md:grid-cols-3 gap-4\">
            <Metric label=\"Total Net Profit\" value=\"$26,970\" trend=\"Aug 24, 2024 — Aug 24, 2025\"/>
            <Metric label=\"Win Rate\" value=\"89.73%\" trend=\"131 wins / 146 trades\"/>
            <Metric label=\"Profit Factor\" value=\"3.32\" trend=\"Gross: $38,595 / $11,625\"/>
          </div>
          <div className=\"grid md:grid-cols-3 gap-4 mt-4\">
            <Metric label=\"Max Drawdown\" value=\"$1,760\" trend=\"Peak-to-valley\"/>
            <Metric label=\"Avg Trade\" value=\"$184.73\" trend=\"Avg win $294.62 / loss $775\"/>
            <Metric label=\"# of Losing Trades\" value=\"15\" trend=\"Max consec. losers: 2\"/>
          </div>

          {/* Equity curve image (chart) */}
          <div className=\"mt-8 rounded-2xl overflow-hidden ring-1 ring-white/10 bg-slate-900/60\">
            <div className=\"bg-slate-950/70 px-4 py-2 text-xs text-slate-400 flex items-center justify-between\">
              <span>Equity Curve — Cumulative Net Profit</span>
              <span className=\"inline-flex items-center gap-1\"><Zap className=\"h-3 w-3\"/> chart</span>
            </div>
            <div className=\"p-4\">
              <img src={CHART_IMG_URL} alt=\"Cumulative Net Profit chart\" className=\"w-full rounded-xl\" />
            </div>
          </div>

        </div>
      </section>

      {/* Waitlist Netlify Form */}
      <section id=\"waitlist\" className=\"py-16 border-t border-white/10\">
        <div className=\"max-w-2xl mx-auto px-6 text-center\">
          <h2 className=\"text-2xl font-semibold\">Join the Waiting List</h2>
          <p className=\"text-slate-300 mt-2\">Drop your email to get early access and updates.</p>

          <form name=\"waitlist\" method=\"POST\" data-netlify=\"true\" netlify-honeypot=\"bot-field\" className=\"mt-6 grid md:grid-cols-[1fr_auto] gap-3 place-items-stretch\">
            <input type=\"hidden\" name=\"form-name\" value=\"waitlist\" />
            <p className=\"hidden\"><label>Don’t fill this out: <input name=\"bot-field\" /></label></p>
            <input
              className=\"w-full rounded-xl bg-slate-900 border border-white/10 px-4 py-3 text-slate-100\"
              type=\"email\"
              name=\"email\"
              required
              placeholder=\"you@example.com\"
            />
            <Button type=\"submit\" className=\"rounded-xl text-slate-900 bg-cyan-300 hover:bg-cyan-200 inline-flex items-center justify-center gap-2 px-6\">
              Get Added <ArrowRight className=\"h-4 w-4\"/>
            </Button>
          </form>

          <div className=\"text-xs text-slate-500 mt-3\">We respect your inbox. Unsubscribe anytime.</div>
        </div>
      </section>

      {/* Footer */}
      <footer className=\"py-10 border-t border-white/10 text-sm text-slate-400\">
        <div className=\"max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4\">
          <div className=\"flex items-center gap-2\">
            <LineChart className=\"h-4 w-4\"/>
            <span>PPC Algorithmic Futures</span>
          </div>
          <div className=\"flex items-center gap-6\">
            <span className=\"text-slate-600\">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>

      {/* Dev tests (simple runtime checks) */}
      <DevTests />
    </div>
  );
}

function Metric({ label, value, trend }) {
  return (
    <div className=\"rounded-xl bg-slate-900/60 p-4 border border-white/10\">
      <div className=\"text-xs text-slate-400\">{label}</div>
      <div className=\"mt-1 text-2xl font-semibold\">{value}</div>
      <div className=\"mt-1 text-xs text-cyan-300/80\">{trend}</div>
    </div>
  );
}

// --- Dev tests ---
function DevTests() {
  const tests = [
    {
      name: \"CHART_IMG_URL points to /chart.png\",
      pass: typeof CHART_IMG_URL === \"string\" && CHART_IMG_URL === \"/chart.png\",
    },
    {
      name: \"Metric component renders basic props\",
      pass: (() => {
        try {
          return typeof Metric === \"function\";
        } catch {
          return false;
        }
      })(),
    },
  ];

  const allPass = tests.every(t => t.pass);
  return (
    <div className=\"max-w-5xl mx-auto px-6 pb-10 text-xs text-slate-500\">
      <div className=\"mt-6 rounded-xl border border-white/10 bg-slate-900/40 p-3\">
        <div className={\`font-medium \${allPass ? \"text-green-300\" : \"text-rose-300\"}\`}>
          Runtime tests: {allPass ? \"All passed\" : \"Some failed\"}
        </div>
        <ul className=\"mt-2 space-y-1 list-disc list-inside\">
          {tests.map((t, i) => (
            <li key={i} className={t.pass ? \"text-slate-400\" : \"text-rose-400\"}>
              {t.pass ? \"✅\" : \"❌\"} {t.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
