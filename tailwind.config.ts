import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";
import animate from "tailwindcss-animate";

const config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1550px",
      },
    },
    extend: {
      colors: {
        // Home page palette (Phase-2 design). `h-*` colors follow the theme through vars set in globals.css.
        navy: { 800: "#0F2F4C", 900: "#0B1E31", 950: "#071321" },
        copper: { 400: "#DF9770", 700: "#A4572C" },
        fog: { 100: "#EAF0F6", 200: "#C9D5E1", 300: "#A9B8C8" },
        h: {
          bg: "var(--h-bg)",
          surface: "var(--h-surface)",
          surface2: "var(--h-surface-2)",
          text: "var(--h-text)",
          muted: "var(--h-muted)",
          line: "var(--h-line)",
          accent: "var(--h-accent)",
          btn: "var(--h-btn)",
          "btn-text": "var(--h-btn-text)",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      spacing: { gutter: "clamp(16px, 4vw, 32px)", pad: "clamp(56px, 8vw, 96px)", band: "clamp(48px, 7vw, 80px)", hero: "clamp(56px, 8vw, 112px)" },
      maxWidth: { wrap: "1200px" },
      fontSize: {
        h1: "clamp(2.25rem, 1.5rem + 3.4vw, 3.75rem)",
        h2: "clamp(1.75rem, 1.4rem + 1.2vw, 2.25rem)",
        quote: "clamp(1.25rem, 1rem + 1vw, 1.5rem)",
      },
      transitionTimingFunction: { soft: "cubic-bezier(.2, .7, .2, 1)", expo: "cubic-bezier(.16, 1, .3, 1)", quart: "cubic-bezier(.165, .84, .44, 1)" },
      transitionDuration: { 250: "250ms", 400: "400ms", 600: "600ms", 800: "800ms" },
      borderRadius: {
        card: "18px",
        ctl: "10px",
        chip: "6px",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        display: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        body: ["var(--font-plex)", "system-ui", "sans-serif"],
        code: ["var(--font-geist-mono)"],
        regular: ["var(--font-geist-sans)"],
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(18px)" } },
        grow: { from: { transform: "scale(0)" } },
        "menu-in": { from: { opacity: "0", transform: "translateY(-6px)" } },
        // Home hero entrance (home.tsx): tape runs across and peels off, `show` appears under it, words lift out of their slots, the trail draws in.
        tape: {
          "0%": { transform: "scaleX(0)", transformOrigin: "left" },
          "50%": { transform: "scaleX(1)", transformOrigin: "left" },
          "51%": { transform: "scaleX(1)", transformOrigin: "right" },
          "100%": { transform: "scaleX(0)", transformOrigin: "right" },
        },
        show: { "0%, 49%": { opacity: "0" }, "50%": { opacity: "1" } },
        lift: { from: { transform: "translateY(140%) rotate(4deg)" } },
        trail: { from: { clipPath: "inset(0 100% 0 0)" } },
        // Integrations orbit: a dash runs along a path (pathLength=100), the hub rings spread out and fade.
        flow: { from: { strokeDashoffset: "100" }, to: { strokeDashoffset: "0" } },
        halo: { from: { transform: "scale(1)", opacity: ".7" }, to: { transform: "scale(1.9)", opacity: "0" } },
        // Integrations hero: a packet fades in, rides its road (pathLength=100) and fades out; logo tiles bob.
        packet: { "0%": { strokeDashoffset: "100", opacity: "0" }, "12%, 88%": { opacity: "1" }, "100%": { strokeDashoffset: "0", opacity: "0" } },
        float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
        // Ecommerce hero, one 4.5s loop: a + is tapped, the item flies to the cart (--tx, --ty), the cart bumps. The search types.
        tap: { "0%, 6%": { transform: "scale(.5)", opacity: "0" }, "9%": { opacity: "1" }, "26%, 100%": { transform: "scale(2)", opacity: "0" } },
        "to-cart": { "0%, 14%": { transform: "translate(0, 0)", opacity: "0" }, "18%": { opacity: "1" }, "46%": { transform: "translate(var(--tx), var(--ty))", opacity: "1" }, "50%, 100%": { transform: "translate(var(--tx), var(--ty))", opacity: "0" } },
        bump: { "0%, 46%, 66%, 100%": { transform: "scale(1)" }, "54%": { transform: "scale(1.4)" } },
        typing: { "0%": { transform: "scaleX(0)" }, "45%, 90%": { transform: "scaleX(1)" }, "100%": { transform: "scaleX(0)" } },
        // Marketing hero: the megaphone kicks and its sound arcs ripple (1.5s); a customer reacts as a message lands (4.5s,
        // a message arrives at 45%).
        shout: { "0%, 30%, 100%": { transform: "scale(1)" }, "6%": { transform: "scale(.965) rotate(-1.5deg)" }, "16%": { transform: "scale(1.02) rotate(.6deg)" } },
        blare: { "0%, 100%": { opacity: ".18", transform: "translateX(-7px)" }, "40%": { opacity: "1", transform: "translateX(4px)" } },
        react: { "0%, 42%": { opacity: "0", transform: "scale(0)" }, "48%": { opacity: "1", transform: "scale(1.3)" }, "54%, 86%": { opacity: "1", transform: "scale(1)" }, "94%, 100%": { opacity: "0", transform: "scale(.6)" } },
        // Mini icons in the Payments workflow tags (product-icons.tsx). Each moves for part of its 2.8s, then rests.
        "mi-print": { "0%, 10%, 100%": { transform: "scaleY(.2)" }, "40%, 80%": { transform: "scaleY(1)" } },
        "mi-hop": { "0%, 45%, 100%": { transform: "translateY(0)" }, "12%": { transform: "translateY(-7px)" }, "24%": { transform: "translateY(0)" }, "33%": { transform: "translateY(-3.5px)" } },
        "mi-scan": { "0%, 100%": { transform: "translateY(-14px)" }, "50%": { transform: "translateY(14px)" } },
        "mi-drop": { "0%": { transform: "translateY(-18px)", opacity: "0" }, "18%": { opacity: "1" }, "36%": { transform: "translateY(0)" }, "44%": { transform: "translateY(-4px)" }, "52%, 82%": { transform: "translateY(0)", opacity: "1" }, "96%, 100%": { transform: "translateY(0)", opacity: "0" } },
        "mi-peek": { "0%, 10%, 100%": { transform: "scaleY(.25)" }, "38%": { transform: "scaleY(1.12)" }, "48%, 76%": { transform: "scaleY(1)" } },
        "mi-swipe": { "0%, 60%, 100%": { transform: "translateX(0)" }, "12%": { transform: "translateX(-5px)" }, "30%": { transform: "translateX(7px)" }, "46%": { transform: "translateX(-1.5px)" } },
        "mi-streak": { "0%, 12%, 55%, 100%": { opacity: "0" }, "28%": { opacity: "1" } },
      },
      animation: {
        rise: "rise .7s cubic-bezier(.2, .7, .2, 1) both",
        grow: "grow .8s cubic-bezier(.2, .8, .2, 1) both",
        tape: "tape .9s cubic-bezier(.7, 0, .3, 1) .1s both",
        show: "show .9s linear .1s both",
        lift: "lift .9s cubic-bezier(.25, 1.25, .5, 1) both",
        trail: "trail 1.1s cubic-bezier(.6, 0, .2, 1) both",
        "menu-in": "menu-in .18s cubic-bezier(.2, .7, .2, 1) both",
        flow: "flow 3.6s linear infinite",
        halo: "halo 3.2s cubic-bezier(.2, .7, .2, 1) infinite",
        packet: "packet 2.7s linear infinite",
        float: "float 4s ease-in-out infinite",
        tap: "tap 4.5s ease-out infinite",
        "to-cart": "to-cart 4.5s cubic-bezier(.5, 0, .3, 1) infinite",
        bump: "bump 4.5s ease-in-out infinite",
        typing: "typing 4.5s steps(14) infinite",
        shout: "shout 1.5s ease-out infinite",
        blare: "blare 1.5s ease-out infinite",
        react: "react 4.5s ease-out infinite both",
        "mi-print": "mi-print 2.8s steps(18) infinite",
        "mi-hop": "mi-hop 2.8s ease-in-out infinite",
        "mi-scan": "mi-scan 2.4s ease-in-out infinite",
        "mi-drop": "mi-drop 2.8s ease-in infinite",
        "mi-peek": "mi-peek 2.8s ease-in-out infinite",
        "mi-swipe": "mi-swipe 2.8s ease-in-out infinite",
        "mi-streak": "mi-streak 2.8s ease-out infinite",
      },
    },
  },
  plugins: [animate, typography],
} satisfies Config;

export default config;
