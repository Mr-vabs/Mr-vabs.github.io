import { useCallback, useEffect, useState } from "react";

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0e1220" : "#fbf7ef");
  }, [dark]);

  const toggle = useCallback(() => {
    setDark((d) => {
      try { localStorage.setItem("theme", d ? "light" : "dark"); } catch { /* private mode */ }
      return !d;
    });
  }, []);

  return { dark, toggle };
}
