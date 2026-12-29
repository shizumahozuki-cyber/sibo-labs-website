"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@showcases/shared/asset";
import { Photo } from "@showcases/shared/photo";
import { photos } from "@/data/photos";

/** A loop filmed from the Vantor site itself, with a button to stop it. Loads only when it comes near. Stays a picture when motion is reduced or data is being saved. */
export function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false), [live, setLive] = useState(false), [held, setHeld] = useState(false); const stop = useRef(false);
  useEffect(() => {
    const el = video.current?.parentElement; const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData; if (!el || saving || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); if (!stop.current) void video.current?.play().catch(() => {}); } else video.current?.pause(); }, { rootMargin: "300px" }); io.observe(el); return () => io.disconnect();
  }, []);
  const toggle = () => { const v = video.current; if (!v) return; stop.current = !stop.current; setHeld(stop.current); if (stop.current) v.pause(); else void v.play().catch(() => {}); };
  return (<>
    <span className="absolute inset-0 block"><Photo photo={photos["vantor-poster"]} alt="Vantor Automotive: a dark blue electric car under ribbons of light" sizes="(max-width: 767px) 180vw, 100vw" className="absolute inset-0 size-full object-cover object-[68%_50%]" /><video ref={video} src={on ? asset("/film/vantor.mp4") : undefined} autoPlay={on} muted loop playsInline preload="none" onPlaying={() => setLive(true)} aria-hidden="true" className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${live ? "opacity-100" : "opacity-0"}`} /></span>
    {live && <button type="button" onClick={toggle} aria-label={held ? "Play the film" : "Pause the film"} className="absolute top-[clamp(84px,13vh,140px)] right-[max(clamp(18px,4vw,64px),calc((100%-1560px)/2+64px))] z-20 grid size-12 place-items-center rounded-[3px] border border-white/35 bg-black/40 text-white transition-colors hover:bg-white hover:text-black"><svg viewBox="0 0 20 20" className="size-5" fill="currentColor" aria-hidden="true">{held ? <path d="M6 3.5 16.5 10 6 16.5Z" /> : <path d="M5.4 4h3v12h-3zM11.6 4h3v12h-3z" />}</svg></button>}
  </>);
}
