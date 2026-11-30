import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

/** Animates the first number found in `value` ("~20%", "2M+", "350+"). Non-numeric values render as-is. */
export function CountUp({ value, duration = 1.6 }: { value: string | number; duration?: number }) {
  const text = String(value);
  const m = text.match(/^(\D*)([\d.,]+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const target = m ? parseFloat(m[2].replace(/,/g, "")) : 0;
  const decimals = m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !m) return;
    const c = animate(0, target, { duration, ease: "easeOut", onUpdate: (v) => setN(v) });
    return () => c.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!m) return <span ref={ref}>{text}</span>;
  return (
    <span ref={ref}>
      {m[1]}
      {n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {m[3]}
    </span>
  );
}
