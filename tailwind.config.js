module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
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
        success: {
          foreground: "hsl(var(--color-success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--color-warning))",
          foreground: "hsl(var(--color-warning-foreground))",
        },
        hero: {
          DEFAULT: "hsl(var(--color-hero))",
          foreground: "hsl(var(--color-hero-foreground))",
        },
        navbar: {
          DEFAULT: "hsl(var(--color-navbar))",
          foreground: "hsl(var(--color-navbar-foreground))",
        },
        cta: {
          DEFAULT: "hsl(var(--color-cta))",
          foreground: "hsl(var(--color-cta-foreground))",
          secondary: "hsl(var(--color-cta-secondary))",
          "secondary-foreground":
            "hsl(var(--color-cta-secondary-foreground))",
          hover: "hsl(var(--color-cta-hover))",
        },
        gray: {
          50: "hsl(var(--color-gray-50))",
          100: "hsl(var(--color-gray-100))",
          200: "hsl(var(--color-gray-200))",
          300: "hsl(var(--color-gray-300))",
          400: "hsl(var(--color-gray-400))",
          500: "hsl(var(--color-gray-500))",
          600: "hsl(var(--color-gray-600))",
          700: "hsl(var(--color-gray-700))",
          780: "hsl(var(--color-gray-780))",
          800: "hsl(var(--color-gray-800))",
          900: "hsl(var(--color-gray-900))",
        },
      },

      fontFamily: {
        sans: ['"App Sans"', "sans-serif"],
        serif: ['"App Serif"', "serif"],
        mono: ['"App Mono"', "monospace"],
      },

      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },

      backgroundImage: {
        "gradient-hero": "var(--gradient-1)",
        "gradient-feature": "var(--gradient-2)",
        "button-border-gradient": "var(--button-border-gradient)",
      },

      fontSize: {
        h1: [
          "3.998rem",
          {
            lineHeight: "1.2",
            letterSpacing: "-0.025em",
            fontWeight: "500",
          },
        ],
        h2: [
          "2.828rem",
          {
            lineHeight: "1.2",
            letterSpacing: "-0.025em",
            fontWeight: "500",
          },
        ],
        h3: [
          "1.999rem",
          {
            lineHeight: "1.2",
            letterSpacing: "-0.025em",
            fontWeight: "500",
          },
        ],
        h4: [
          "1.414rem",
          {
            lineHeight: "1.2",
            letterSpacing: "-0.025em",
            fontWeight: "500",
          },
        ],
        h5: [
          "1.25rem",
          {
            lineHeight: "1.3",
            letterSpacing: "-0.02em",
            fontWeight: "500",
          },
        ],
        h6: [
          "1rem",
          {
            lineHeight: "1.4",
            letterSpacing: "-0.01em",
            fontWeight: "500",
          },
        ],
        body: ["1rem", { lineHeight: "1.5", fontWeight: "400" }],
        small: ["0.8rem", { lineHeight: "1.5", fontWeight: "400" }],
        label: ["0.75rem", { lineHeight: "1.4", fontWeight: "400" }],
      },

      transitionTimingFunction: {
        in: "ease-in",
      },

      spacing: {
        18: "4.5rem",
      },
    },
  },

  plugins: [require("tailwindcss-animate")],
};
