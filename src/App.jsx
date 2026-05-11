import { useState, useEffect } from "react";
import { AreaChart, Area, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from "recharts";

const portfolioGrowth = [
  { m: "Jan", v: 1380000 }, { m: "Feb", v: 1395000 }, { m: "Mar", v: 1410000 },
  { m: "Apr", v: 1430000 }, { m: "May", v: 1537025 },
];
const netWorthData = [
  { m: "Jan", nw: 1060000, debt: 320000 }, { m: "Feb", nw: 1075000, debt: 318000 },
  { m: "Mar", nw: 1090000, debt: 315000 }, { m: "Apr", nw: 1110000, debt: 312000 },
  { m: "May", nw: 1137025, debt: 400000 },
];
const spendingData = [
  { m: "Apr", spent: 44543, budget: 70400 },
  { m: "May", spent: 75145, budget: 70400 },
];
const allocation = [
  { name: "Fixed Income", value: 31.9, color: "#7C5CFC" },
  { name: "Global Equity", value: 31.8, color: "#4F9CF9" },
  { name: "Balanced", value: 20.4, color: "#22D3EE" },
  { name: "Gold", value: 8.1, color: "#FBBF24" },
  { name: "US Equity", value: 6.7, color: "#34D399" },
  { name: "Thai Equity", value: 1.1, color: "#F472B6" },
];
const movers = [
  { name: "Gold Fund", pct: +10.98, pos: true },
  { name: "S&P500", pct: +5.57, pos: true },
  { name: "SCBRM2", pct: +3.26, pos: true },
  { name: "Durable Eq", pct: -4.89, pos: false },
];
const funds = [
  { name: "M11UGD", type: "Global Eq", value: "฿437,186", ret: "+6.23%", daily: "-4.89%", pos: true, dpos: false },
  { name: "M10UGBF", type: "Balanced", value: "฿313,815", ret: "+6.76%", daily: "+0.49%", pos: true, dpos: true },
  { name: "M02FI", type: "Fixed Inc", value: "฿314,875", ret: "+7.12%", daily: "-0.16%", pos: true, dpos: false },
  { name: "M07SG", type: "Gold", value: "฿124,652", ret: "+6.01%", daily: "+10.98%", pos: true, dpos: true },
  { name: "M12UGIS", type: "Fixed Inc", value: "฿62,711", ret: "+6.67%", daily: "-0.48%", pos: true, dpos: false },
  { name: "SCBRM2", type: "Thai Eq", value: "฿17,023", ret: "+13.49%", daily: "+3.26%", pos: true, dpos: true },
];
const insights = [
  { icon: "⚖️", text: "Fixed Income 3.2% overweight. Consider shifting ~฿49K to Global Equity.", type: "warn" },
  { icon: "✅", text: "Emergency fund healthy at 6.2 months coverage.", type: "ok" },
  { icon: "📈", text: "Gold boosting daily returns significantly (+10.98% today).", type: "ok" },
  { icon: "💡", text: "International equity improving diversification vs domestic.", type: "info" },
];

const Spark = ({ data, color, positive }) => (
  <ResponsiveContainer width="100%" height={36}>
    <AreaChart data={data} margin={{ top: 2, bottom: 2 }}>
      <defs>
        <linearGradient id={`sg-${color.replace("#","")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.3} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <Area type="monotone" dataKey="v" stroke={color} strokeWidth={1.5}
        fill={`url(#sg-${color.replace("#","")})`} dot={false} />
    </AreaChart>
  </ResponsiveContainer>
);

const tabs = [
  { id: "overview", label: "Overview", icon: "⊞" },
  { id: "investments", label: "Investments", icon: "◈" },
  { id: "performance", label: "Performance", icon: "↗" },
  { id: "planning", label: "Planning", icon: "◎" },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [darkMode, setDarkMode] = useState(true);
  const [timeFilter, setTimeFilter] = useState("ALL");

  const dm = darkMode;
  const bg = dm ? "#0A0A14" : "#F4F3FF";
  const surface = dm ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.85)";
  const surfaceBorder = dm ? "rgba(255,255,255,0.08)" : "rgba(124,92,252,0.12)";
  const text = dm ? "#FFFFFF" : "#0F0E17";
  const muted = dm ? "#94A3B8" : "#94A3B8";
  const accent = "#7C5CFC";
  const accent2 = "#4F9CF9";

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: bg, color: text, minHeight: "100vh", maxWidth: 1200, margin: "0 auto" }}>

      {/* ── HEADER ── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        background: dm ? "rgba(10,10,20,0.85)" : "rgba(244,243,255,0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: `1px solid ${surfaceBorder}`,
        padding: "14px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg,#7C5CFC,#4F9CF9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>G</div>
          <span style={{ fontWeight: 700, fontSize: 16, letterSpacing: "-0.3px" }}>Gift Finance</span>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-1px", background: "linear-gradient(135deg,#7C5CFC,#4F9CF9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>฿1,537,025</div>
          <div style={{ fontSize: 11, color: muted }}>Total Portfolio · May 10, 2026</div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <button onClick={() => setDarkMode(!dm)} style={{ background: surface, border: `1px solid ${surfaceBorder}`, color: text, borderRadius: 8, padding: "6px 12px", fontSize: 12, cursor: "pointer" }}>
            {dm ? "☀️ Light" : "🌙 Dark"}
          </button>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#7C5CFC,#F472B6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, cursor: "pointer" }}>👤</div>
        </div>
      </div>

      {/* ── TABS ── */}
      <div style={{
        position: "sticky", top: 61, zIndex: 40,
        background: dm ? "rgba(10,10,20,0.9)" : "rgba(244,243,255,0.9)",
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${surfaceBorder}`,
        display: "flex", gap: 0, overflowX: "auto",
        scrollbarWidth: "none",
      }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            flex: "0 0 auto", padding: "14px 28px",
            background: "transparent", border: "none", cursor: "pointer",
            color: activeTab === t.id ? accent : muted,
            fontWeight: activeTab === t.id ? 700 : 500,
            fontSize: 14, position: "relative",
            transition: "all 0.2s",
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <span style={{ fontSize: 16 }}>{t.icon}</span>
            {t.label}
            {activeTab === t.id && (
              <div style={{ position: "absolute", bottom: 0, left: 16, right: 16, height: 2, borderRadius: 999, background: `linear-gradient(90deg,${accent},${accent2})` }} />
            )}
          </button>
        ))}
      </div>

      {/* ── CONTENT ── */}
      <div style={{ padding: "24px 20px", maxWidth: 1160, margin: "0 auto" }}>

        {/* ════ OVERVIEW TAB ════ */}
        {activeTab === "overview" && (
          <div>
            {/* KPI Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16, marginBottom: 24 }}>
              {[
                { label: "Total Portfolio", value: "฿1,537,025", sub: "+5.94% all time", badge: "On Track", badgeColor: "#22C55E", sparkColor: "#7C5CFC" },
                { label: "Net Worth", value: "฿1,137,025", sub: "Assets − liabilities", badge: "Healthy", badgeColor: "#4F9CF9", sparkColor: "#4F9CF9" },
                { label: "Total Debt", value: "฿400,000", sub: "Current liabilities", badge: "Stable", badgeColor: "#FBBF24", sparkColor: "#EF4444" },
                { label: "Emergency Fund", value: "6.2 months", sub: "Target: 6 months", badge: "✅ Healthy", badgeColor: "#22C55E", sparkColor: "#22C55E" },
              ].map((c, i) => (
                <div key={i} style={{
                  background: surface, border: `1px solid ${surfaceBorder}`,
                  borderRadius: 20, padding: "20px 20px 14px",
                  backdropFilter: "blur(20px)",
                  boxShadow: dm ? "0 8px 32px rgba(0,0,0,0.3)" : "0 4px 24px rgba(124,92,252,0.08)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  cursor: "default",
                }}>
                  <div style={{ fontSize: 12, color: muted, marginBottom: 6, fontWeight: 500 }}>{c.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 4 }}>{c.value}</div>
                  <div style={{ marginBottom: 8 }}>
                    <Spark data={portfolioGrowth} color={c.sparkColor} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: muted }}>{c.sub}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: c.badgeColor, background: `${c.badgeColor}18`, padding: "3px 8px", borderRadius: 999 }}>{c.badge}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              {/* Portfolio Growth */}
              <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>Portfolio Growth</div>
                    <div style={{ fontSize: 12, color: muted }}>All time</div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {["1M","3M","ALL"].map(f => (
                      <button key={f} onClick={() => setTimeFilter(f)} style={{
                        padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer",
                        background: timeFilter === f ? accent : "transparent",
                        color: timeFilter === f ? "white" : muted,
                        border: `1px solid ${timeFilter === f ? accent : surfaceBorder}`,
                      }}>{f}</button>
                    ))}
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={160}>
                  <AreaChart data={portfolioGrowth}>
                    <defs>
                      <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7C5CFC" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#7C5CFC" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="m" tick={{ fill: muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: muted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `฿${(v/1000000).toFixed(1)}M`} />
                    <Tooltip contentStyle={{ background: dm ? "#1A1A2E" : "white", border: `1px solid ${surfaceBorder}`, borderRadius: 12, fontSize: 12 }} formatter={v => [`฿${v.toLocaleString()}`, "Portfolio"]} />
                    <Area type="monotone" dataKey="v" stroke="#7C5CFC" strokeWidth={2.5} fill="url(#pg)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Asset Allocation */}
              <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)" }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Asset Allocation</div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <ResponsiveContainer width={140} height={140}>
                    <PieChart>
                      <Pie data={allocation} cx="50%" cy="50%" innerRadius={42} outerRadius={65} dataKey="value" strokeWidth={0}>
                        {allocation.map((a, i) => <Cell key={i} fill={a.color} />)}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ flex: 1 }}>
                    {allocation.map((a, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: muted, flex: 1 }}>{a.name}</span>
                        <span style={{ fontSize: 12, fontWeight: 700 }}>{a.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Movers + Net Worth */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 16 }}>
              {/* Movers */}
              <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)" }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Today's Movers</div>
                {movers.map((m, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < movers.length - 1 ? `1px solid ${surfaceBorder}` : "none" }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{m.name}</div>
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 800, color: m.pos ? "#22C55E" : "#EF4444", background: m.pos ? "#22C55E18" : "#EF444418", padding: "4px 10px", borderRadius: 8 }}>
                      {m.pos ? "+" : ""}{m.pct}%
                    </span>
                  </div>
                ))}
              </div>

              {/* Net Worth Trend */}
              <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)" }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Net Worth Trend</div>
                <ResponsiveContainer width="100%" height={160}>
                  <LineChart data={netWorthData}>
                    <XAxis dataKey="m" tick={{ fill: muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: muted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `฿${(v/1000000).toFixed(1)}M`} />
                    <Tooltip contentStyle={{ background: dm ? "#1A1A2E" : "white", border: `1px solid ${surfaceBorder}`, borderRadius: 12, fontSize: 12 }} />
                    <Line type="monotone" dataKey="nw" stroke="#22C55E" strokeWidth={2.5} dot={false} name="Net Worth" />
                    <Line type="monotone" dataKey="debt" stroke="#EF4444" strokeWidth={2} dot={false} strokeDasharray="4 3" name="Debt" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* ════ INVESTMENTS TAB ════ */}
        {activeTab === "investments" && (
          <div>
            {/* Personal vs Retirement */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              {[
                { label: "Personal Investments", value: "฿283,786", pct: "18.5%", color: accent, fill: 18.5 },
                { label: "Retirement Portfolio", value: "฿1,253,239", pct: "81.5%", color: accent2, fill: 81.5 },
              ].map((c, i) => (
                <div key={i} style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)" }}>
                  <div style={{ fontSize: 12, color: muted, marginBottom: 6 }}>{c.label}</div>
                  <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 12 }}>{c.value}</div>
                  <div style={{ height: 6, background: `${c.color}20`, borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${c.fill}%`, background: `linear-gradient(90deg,${c.color},${c.color}99)`, borderRadius: 999 }} />
                  </div>
                  <div style={{ fontSize: 12, color: muted, marginTop: 6 }}>{c.pct} of total portfolio</div>
                </div>
              ))}
            </div>

            {/* Fund Table */}
            <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)", marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>Fund Breakdown</div>
                <input placeholder="Search funds..." style={{ background: dm ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)", border: `1px solid ${surfaceBorder}`, borderRadius: 10, padding: "6px 12px", fontSize: 12, color: text, outline: "none", width: 160 }} />
              </div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr>
                      {["Fund","Type","Value","Return","Daily"].map(h => (
                        <th key={h} style={{ textAlign: "left", padding: "8px 12px", color: muted, fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: `1px solid ${surfaceBorder}` }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {funds.map((f, i) => (
                      <tr key={i} style={{ borderBottom: `1px solid ${surfaceBorder}` }}>
                        <td style={{ padding: "12px", fontWeight: 700 }}>{f.name}</td>
                        <td style={{ padding: "12px" }}>
                          <span style={{ fontSize: 11, background: `${accent}18`, color: accent, padding: "3px 8px", borderRadius: 999, fontWeight: 600 }}>{f.type}</span>
                        </td>
                        <td style={{ padding: "12px", fontWeight: 600 }}>{f.value}</td>
                        <td style={{ padding: "12px", color: "#22C55E", fontWeight: 700 }}>{f.ret}</td>
                        <td style={{ padding: "12px" }}>
                          <span style={{ color: f.dpos ? "#22C55E" : "#EF4444", fontWeight: 700, background: f.dpos ? "#22C55E18" : "#EF444418", padding: "3px 8px", borderRadius: 8 }}>{f.daily}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Allocation Bars */}
            <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)" }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Asset Class Exposure</div>
              {allocation.map((a, i) => (
                <div key={i} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                    <span style={{ fontWeight: 500 }}>{a.name}</span>
                    <span style={{ fontWeight: 700 }}>{a.value}%</span>
                  </div>
                  <div style={{ height: 8, background: `${a.color}20`, borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${a.value * 2.5}%`, background: a.color, borderRadius: 999, transition: "width 0.8s ease" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ════ PERFORMANCE TAB ════ */}
        {activeTab === "performance" && (
          <div>
            {/* KPIs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
              {[
                { label: "YTD Return", value: "+5.94%", color: "#22C55E" },
                { label: "Daily Return", value: "+1.23%", color: "#22C55E" },
                { label: "Unrealized G/L", value: "+฿86,203", color: "#22C55E" },
                { label: "vs Benchmark", value: "+2.1%", color: "#4F9CF9" },
              ].map((k, i) => (
                <div key={i} style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)", textAlign: "center" }}>
                  <div style={{ fontSize: 12, color: muted, marginBottom: 8 }}>{k.label}</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: k.color, letterSpacing: "-0.5px" }}>{k.value}</div>
                </div>
              ))}
            </div>

            {/* Main Chart */}
            <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 24, backdropFilter: "blur(20px)", marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>Portfolio Performance</div>
                  <div style={{ fontSize: 12, color: muted }}>vs SET Index benchmark</div>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  {["1M","3M","6M","1Y","ALL"].map(f => (
                    <button key={f} onClick={() => setTimeFilter(f)} style={{
                      padding: "5px 12px", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer",
                      background: timeFilter === f ? accent : "transparent",
                      color: timeFilter === f ? "white" : muted,
                      border: `1px solid ${timeFilter === f ? accent : surfaceBorder}`,
                      transition: "all 0.2s",
                    }}>{f}</button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={portfolioGrowth}>
                  <defs>
                    <linearGradient id="perf1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7C5CFC" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#7C5CFC" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="perf2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4F9CF9" stopOpacity={0.15} />
                      <stop offset="100%" stopColor="#4F9CF9" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="m" tick={{ fill: muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: muted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `฿${(v/1000000).toFixed(1)}M`} />
                  <Tooltip contentStyle={{ background: dm ? "#1A1A2E" : "white", border: `1px solid ${surfaceBorder}`, borderRadius: 12, fontSize: 12 }} />
                  <Area type="monotone" dataKey="v" stroke="#7C5CFC" strokeWidth={2.5} fill="url(#perf1)" dot={false} name="Portfolio" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Spending Bar */}
            <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)" }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Monthly Spending vs Budget</div>
              <div style={{ fontSize: 12, color: muted, marginBottom: 16 }}>Apr–May 2026 · Red = over budget</div>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={spendingData} barGap={4}>
                  <XAxis dataKey="m" tick={{ fill: muted, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: muted, fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `฿${(v/1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: dm ? "#1A1A2E" : "white", border: `1px solid ${surfaceBorder}`, borderRadius: 12, fontSize: 12 }} />
                  <Bar dataKey="spent" name="Spent" radius={[6,6,0,0]}>
                    {spendingData.map((d, i) => <Cell key={i} fill={d.spent > d.budget ? "#EF4444" : "#7C5CFC"} />)}
                  </Bar>
                  <Bar dataKey="budget" name="Budget" fill={`${accent2}30`} radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ════ PLANNING TAB ════ */}
        {activeTab === "planning" && (
          <div>
            {/* Health Score */}
            <div style={{ background: `linear-gradient(135deg,${accent}22,${accent2}18)`, border: `1px solid ${accent}30`, borderRadius: 20, padding: 24, marginBottom: 16, backdropFilter: "blur(20px)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 12, color: muted, marginBottom: 4 }}>Financial Health Score</div>
                  <div style={{ fontSize: 42, fontWeight: 900, letterSpacing: "-2px", background: `linear-gradient(135deg,${accent},${accent2})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>78</div>
                  <div style={{ fontSize: 13, color: muted }}>Good — 2 items need attention</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ width: 80, height: 80, borderRadius: "50%", border: `6px solid ${accent}40`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `6px solid ${accent}`, clipPath: "inset(0 0 30% 0 round 50%)" }} />
                    <span style={{ fontSize: 24 }}>💎</span>
                  </div>
                </div>
              </div>
              <div style={{ height: 8, background: `${accent}20`, borderRadius: 999, marginTop: 16, overflow: "hidden" }}>
                <div style={{ height: "100%", width: "78%", background: `linear-gradient(90deg,${accent},${accent2})`, borderRadius: 999 }} />
              </div>
            </div>

            {/* Goals + Insights */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              {/* Goals */}
              <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)" }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Goal Progress</div>
                {[
                  { label: "Emergency Fund", val: 6.2, max: 6, unit: "months", color: "#22C55E" },
                  { label: "Retirement", val: 1253239, max: 3000000, unit: "฿", color: accent },
                  { label: "Japan Fund", val: 15000, max: 50000, unit: "฿", color: "#FBBF24" },
                ].map((g, i) => (
                  <div key={i} style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                      <span>{g.label}</span>
                      <span style={{ fontWeight: 700, color: g.color }}>{Math.min(100, (g.val/g.max*100)).toFixed(0)}%</span>
                    </div>
                    <div style={{ height: 8, background: `${g.color}20`, borderRadius: 999, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${Math.min(100, g.val/g.max*100)}%`, background: g.color, borderRadius: 999 }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* AI Insights */}
              <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)" }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>AI Insights</div>
                {insights.map((ins, i) => (
                  <div key={i} style={{
                    display: "flex", gap: 10, padding: "10px 12px", borderRadius: 12, marginBottom: 10,
                    background: ins.type === "warn" ? "#FBBF2412" : ins.type === "ok" ? "#22C55E10" : `${accent}10`,
                    border: `1px solid ${ins.type === "warn" ? "#FBBF2430" : ins.type === "ok" ? "#22C55E25" : `${accent}25`}`,
                  }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>{ins.icon}</span>
                    <span style={{ fontSize: 12, color: dm ? "#CBD5E1" : "#334155", lineHeight: 1.5 }}>{ins.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Rebalancing */}
            <div style={{ background: surface, border: `1px solid ${surfaceBorder}`, borderRadius: 20, padding: 20, backdropFilter: "blur(20px)" }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Rebalancing Suggestions</div>
              {[
                { asset: "Fixed Income", gap: "+3.2%", action: "Shift ฿49K → Global Equity", type: "warn" },
                { asset: "Gold", gap: "0.0%", action: "Within target range", type: "ok" },
                { asset: "Balanced Fund", gap: "-0.4%", action: "Within target range", type: "ok" },
                { asset: "Global Equity", gap: "-2.1%", action: "Consider small top-up", type: "info" },
              ].map((r, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: i < 3 ? `1px solid ${surfaceBorder}` : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 16 }}>{r.type === "warn" ? "⚠️" : r.type === "ok" ? "✅" : "💡"}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{r.asset}</div>
                      <div style={{ fontSize: 12, color: muted }}>{r.action}</div>
                    </div>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: r.type === "warn" ? "#FBBF24" : r.type === "ok" ? "#22C55E" : accent }}>{r.gap}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── MOBILE BOTTOM NAV ── */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: dm ? "rgba(10,10,20,0.95)" : "rgba(255,255,255,0.95)",
        backdropFilter: "blur(20px)",
        borderTop: `1px solid ${surfaceBorder}`,
        display: "flex", justifyContent: "space-around",
        padding: "10px 0 16px",
        zIndex: 100,
      }}>
        {[
          { id: "overview", icon: "⊞", label: "Home" },
          { id: "investments", icon: "◈", label: "Invest" },
          { id: "add", icon: "＋", label: "Add", special: true },
          { id: "performance", icon: "↗", label: "Analytics" },
          { id: "planning", icon: "◎", label: "Planning" },
        ].map(n => (
          <button key={n.id} onClick={() => !n.special && setActiveTab(n.id)} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
            background: n.special ? `linear-gradient(135deg,${accent},${accent2})` : "transparent",
            border: "none", cursor: "pointer",
            color: n.special ? "white" : (activeTab === n.id ? accent : muted),
            borderRadius: n.special ? "50%" : 0,
            width: n.special ? 44 : "auto", height: n.special ? 44 : "auto",
            marginTop: n.special ? -10 : 0,
            boxShadow: n.special ? `0 4px 20px ${accent}60` : "none",
          }}>
            <span style={{ fontSize: n.special ? 20 : 18 }}>{n.icon}</span>
            {!n.special && <span style={{ fontSize: 10, fontWeight: 600 }}>{n.label}</span>}
          </button>
        ))}
      </div>

      <div style={{ height: 80 }} />
    </div>
  );
}