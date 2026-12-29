/** Simple street plan of a street that does not exist. */
export function ClinicMap({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label="Map: the clinic is on Linden Avenue, between the tram stop and Harbour Park, with parking on Mill Street">
      <rect width="640" height="420" fill="#e8f0f8" />
      <path d="M430-10c30 90 10 160 60 230s110 90 170 90V-10Z" fill="#cbe6d6" />
      <g fill="#fff"><path d="M-10 176h660v52H-10Z" /><path d="M176-10h40v440h-40Z" /><path d="M-10 336h660v30H-10Z" /><path d="M384 176h34v254h-34Z" /></g>
      <g fill="#d4e0ed"><rect x="20" y="24" width="130" height="126" rx="8" /><rect x="242" y="20" width="96" height="130" rx="8" /><rect x="352" y="34" width="70" height="116" rx="8" /><rect x="20" y="254" width="130" height="58" rx="8" /><rect x="444" y="254" width="180" height="58" rx="8" /><rect x="20" y="386" width="130" height="40" rx="8" /><rect x="242" y="386" width="120" height="40" rx="8" /></g>
      <rect x="242" y="254" width="116" height="58" rx="8" fill="#1f6fd6" />
      <g transform="translate(300 232)"><path d="M0 0c-14-18-22-28-22-41a22 22 0 0 1 44 0C22-28 14-18 0 0Z" fill="#12294f" /><circle cy="-41" r="8.5" fill="#fff" /></g>
      <g className="fill-[#4d607c] text-[15px] font-medium"><text x="28" y="207">Linden Avenue</text><text x="200" y="52" transform="rotate(90 200 52)" dominantBaseline="middle">Mill Street</text><text x="500" y="100" className="fill-[#2c6b4d]">Harbour Park</text><text x="470" y="207">Tram 4, Linden stop</text></g>
      <text x="300" y="289" textAnchor="middle" className="fill-white text-[16px] font-semibold">No. 48</text>
      <g transform="translate(196 286)"><rect x="-13" y="-13" width="26" height="26" rx="6" fill="#12294f" /><text textAnchor="middle" y="6" className="fill-white text-[16px] font-bold">P</text></g>
    </svg>
  );
}
