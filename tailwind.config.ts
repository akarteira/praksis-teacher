import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Design System: Titanium Theme
                platinum: "#F8FAFC",
                titanium: {
                    50: "#F1F5F9",
                    100: "#E2E8F0",
                    200: "#CBD5E1",
                    300: "#94A3B8",
                    400: "#64748B",
                    500: "#475569", // Base
                    600: "#334155",
                    700: "#1E293B",
                    800: "#1A1E26", // Dark Text / Deep Titanium
                    900: "#0F172A",
                },
                karteira: {
                    orange: "#FF5921", // Action Color
                    neon: "#FF7A4D",
                },
                praksis: {
                    purple: "#4F46E5", // Deep Purple (Reflection)
                }
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "titanium-gradient": "linear-gradient(to bottom right, #23272F, #1A1E26)",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"],
            },
        },
    },
    plugins: [],
};
export default config;
