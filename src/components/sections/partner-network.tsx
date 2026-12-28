"use client";
import { useState } from "react";
import { Building2, Handshake, Lightbulb, Network, UserRound } from "lucide-react";
import { partners } from "@/data/company";
import { cn } from "@/lib/utils";

/** Node map: choosing a role shows how it connects a customer with Sibo Labs. */
const nodes = [
  { id: "referral", x: 118, y: 92, icon: UserRound }, { id: "sales", x: 92, y: 330, icon: Handshake },
  { id: "solution", x: 560, y: 356, icon: Network }, { id: "industry", x: 520, y: 78, icon: Lightbulb },
];
const hub = { x: 330, y: 214 };
const customers = [[34, 206], [222, 34], [232, 402], [404, 24], [420, 412], [632, 218]];
const links: Record<string, number[]> = { referral: [0, 1], sales: [0, 2], solution: [4, 5], industry: [3, 5] };

export function PartnerNetwork({ children }: { children?: React.ReactNode }) {
  const [role, setRole] = useState(partners.roles[0].id);
  const current = partners.roles.find((r) => r.id === role)!;
  return (
    <div>
      <div className="relative mx-auto max-w-[42rem]">
        <svg viewBox="0 0 660 440" className="w-full overflow-visible" role="img" aria-label={`Network diagram. ${current.name}: ${current.does.toLowerCase()} between customers and Sibo Labs.`}>
          <defs><radialGradient id="hubglow"><stop stopColor="#42a5ff" stopOpacity=".5" /><stop offset="1" stopColor="#42a5ff" stopOpacity="0" /></radialGradient></defs>
          <circle cx={hub.x} cy={hub.y} r="190" fill="url(#hubglow)" />
          {nodes.map((n) => { const on = n.id === role; return (
            <g key={n.id} fill="none" strokeLinecap="round">
              <path d={`M${n.x} ${n.y}L${hub.x} ${hub.y}`} stroke={on ? "#79e65a" : "#42a5ff"} strokeOpacity={on ? 1 : 0.35} strokeWidth={on ? 3 : 1.5} className="transition-[stroke,stroke-opacity] duration-300" />
              {links[n.id].map((c) => <path key={c} d={`M${customers[c][0]} ${customers[c][1]}L${n.x} ${n.y}`} stroke={on ? "#79e65a" : "#42a5ff"} strokeOpacity={on ? 0.9 : 0.22} strokeWidth={on ? 2.5 : 1.2} className="transition-[stroke,stroke-opacity] duration-300" />)}
              {on && links[n.id].map((c) => <path key={`p${c}`} d={`M${customers[c][0]} ${customers[c][1]}L${n.x} ${n.y}L${hub.x} ${hub.y}`} pathLength={100} className="orbit-glint" stroke="#fff" strokeWidth="4" style={{ animationDuration: "2.6s" }} />)}
            </g>); })}
          {customers.map(([x, y], i) => { const on = links[role].includes(i); return (
            <g key={i} transform={`translate(${x} ${y})`} className={cn("transition-colors duration-300", on ? "text-growth" : "text-[#6fa9e6]")}><circle r="19" fill="#0b1b33" stroke="currentColor" strokeWidth="1.6" /><Building2 x={-9} y={-9} width={18} height={18} strokeWidth={1.8} /></g>); })}
        </svg>
        {nodes.map((n) => { const r = partners.roles.find((x) => x.id === n.id)!; const on = n.id === role; return (
          <button key={n.id} type="button" aria-pressed={on} aria-label={r.name} onClick={() => setRole(n.id)} onPointerEnter={(e) => e.pointerType === "mouse" && setRole(n.id)}
            style={{ left: `${n.x / 6.6}%`, top: `${n.y / 4.4}%` }}
            className={cn("absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-95 md:h-17 md:w-17", on ? "scale-110 border-growth bg-growth text-navy" : "border-electric bg-navy-2 text-electric")}>
            <n.icon className="h-6 w-6 md:h-7 md:w-7" aria-hidden />
          </button>); })}
        <div className="pointer-events-none absolute w-[42%] -translate-x-1/2 -translate-y-1/2" style={{ left: "50%", top: "49%" }}>{children}</div>
      </div>
      <div className="mx-auto mt-6 min-h-28 max-w-[34rem] text-center" aria-live="polite">
        <p className="text-xl font-bold text-growth">{current.name}</p>
        <p className="mt-1.5 text-[#d5e1f2]">{current.text}</p>
      </div>
    </div>
  );
}
