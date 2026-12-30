import { useEffect, useRef, useState } from "react";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Pointer-driven 3D tilt. Children with .pop float above the surface. */
export function Tilt({ className = "", max = 9, children, ...rest }) {
  const move = (e) => {
    if (e.pointerType !== "mouse" || calm()) return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = (e) => ["--rx", "--ry"].forEach((v) => e.currentTarget.style.setProperty(v, "0deg"));
  return <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave} {...rest}>{children}</div>;
}

export function Cube({ faces }) {
  return (
    <div className="cube-scene" aria-hidden="true">
      <div className="cube">{faces.map((f, i) => <span key={f} className={`f${i}`}>{f}</span>)}</div>
    </div>
  );
}

export function Marquee({ items, dark, reverse }) {
  return (
    <div className={`marquee ${dark ? "dark" : ""} ${reverse ? "rev" : ""}`}>
      <div>
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1}>{items.map((t) => <li key={t}>{t}<b>✦</b></li>)}</ul>
        ))}
      </div>
    </div>
  );
}

/* Draggable 3D word sphere (Fibonacci distribution). */
export function Sphere({ words }) {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current, nodes = [...el.children], n = nodes.length;
    const pts = nodes.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    let ax = 0.3, ay = 0, vx = 0, vy = calm() ? 0 : 0.004, last = null, frame;
    const draw = () => {
      ay += vy; ax += vx; vx *= 0.94;
      const R = el.clientWidth * 0.4;
      pts.forEach(([x, y, z], i) => {
        const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = -x * Math.sin(ay) + z * Math.cos(ay);
        const y1 = y * Math.cos(ax) - z1 * Math.sin(ax), z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
        const d = (z2 + 2) / 3;
        nodes[i].style.transform = `translate(-50%,-50%) translate(${x1 * R}px,${y1 * R}px) scale(${0.45 + d * 0.75})`;
        nodes[i].style.opacity = 0.2 + d * 0.8;
        nodes[i].style.zIndex = Math.round(d * 100);
      });
      frame = requestAnimationFrame(draw);
    };
    const down = (e) => { last = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); };
    const drag = (e) => {
      if (!last) return;
      vy = (e.clientX - last[0]) * 0.004; vx = -(e.clientY - last[1]) * 0.004;
      last = [e.clientX, e.clientY];
    };
    const up = () => (last = null);
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", drag);
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", drag);
      el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
    };
  }, []);
  return <div className="sphere" ref={box}>{words.map((w) => <span key={w}>{w}</span>)}</div>;
}

export function Progress() {
  const bar = useRef(null);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return <div className="progress" ref={bar} />;
}

export function Clock() {
  const get = () => new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });
  const [t, setT] = useState(get);
  useEffect(() => { const id = setInterval(() => setT(get()), 10000); return () => clearInterval(id); }, []);
  return <strong className="clock">{t}</strong>;
}

export function CopyEmail({ email }) {
  const [msg, setMsg] = useState("Copy email");
  const copy = () => navigator.clipboard?.writeText(email).then(() => setMsg("Copied ✓"), () => setMsg(email)) ?? setMsg(email);
  return <button className="btn pop" onClick={copy}>{msg}</button>;
}
