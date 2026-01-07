/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bgui: "#F8F9FD",
        grayui: "#64748b",
        accent: "#4F46E5",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
  ],
};
