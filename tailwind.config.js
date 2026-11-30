const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: c("bg"), ink: c("ink"), muted: c("muted"), card: c("card"), tint: c("tint"),
        coral: c("coral"), sun: c("sun"), teal: c("teal"), blue: c("blue"), lilac: c("lilac"),
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
        hand: ["Caveat", "cursive"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      keyframes: {
        spinSlow: { to: { transform: "rotate(360deg)" } },
        float: { "0%,100%": { transform: "translateY(0) rotate(var(--r,0deg))" }, "50%": { transform: "translateY(-12px) rotate(calc(var(--r,0deg) + 4deg))" } },
        blink: { "50%": { opacity: "0" } },
        ping2: { "0%": { transform: "scale(1)", opacity: ".7" }, "100%": { transform: "scale(2.4)", opacity: "0" } },
        nudge: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(8px)" } },
      },
      animation: {
        "spin-slow": "spinSlow 18s linear infinite",
        float: "float 6s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        ping2: "ping2 1.8s cubic-bezier(0,0,.2,1) infinite",
        nudge: "nudge 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
